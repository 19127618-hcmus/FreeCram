// Checks the two lab pages without a browser:  node scripts/check_labs.mjs
// 1. Runs every SQL of the labs on the sample files (in SQLite) and puts the result through the page's own check.
// 2. The expected output shown on the page must pass too, and each known mistake must fail with its own message.
// 3. Every text must have an English and a Vietnamese half.
// SQLite stands in for Data 360 here: this proves the numbers, not that the SQL runs in an org.
import { readFileSync, readdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import vm from "node:vm";

const dir = new URL("../quiz-app/learn/", import.meta.url);
const read = (f) => readFileSync(new URL(f, dir), "utf8");
let failed = 0, passed = 0;
function expect(ok, what) { if (ok) passed++; else { failed++; console.log("FAIL", what); } }

const db = new DatabaseSync(":memory:");
function table(name, csv, rename = (h) => h + "__c") {
  const [head, ...rows] = read("labs/" + csv).trim().split("\n").map((l) => l.split(","));
  const isNumber = head.map((_, i) => rows.every((r) => /^-?[\d.]+$/.test(r[i])));
  db.exec(`CREATE TABLE ${name} (${head.map((h, i) => `"${rename(h)}" ${isNumber[i] ? "NUMERIC" : "TEXT"}`)})`);
  const put = db.prepare(`INSERT INTO ${name} VALUES (${head.map(() => "?")})`);
  rows.forEach((r) => put.run(...r.map((x, i) => (isNumber[i] ? Number(x) : x))));
}
for (const f of readdirSync(new URL("labs/", dir))) table(f.replace(".csv", "__dll"), f);
// The same data after mapping, with the names the labs give.
table("ssot__GoodsProduct__dlm", "lab_products.csv", (h) => ({ product_id: "ssot__Id__c", price: "Price__c", category: "Category__c" })[h] || h);
table("ssot__SalesOrderProductEngagement__dlm", "lab_sales.csv", (h) => ({ product_id: "ssot__ProductId__c", quantity: "ssot__OrderedQuantity__c" })[h] || h);

function open(file) {
  const store = { getItem: () => null, setItem() {} };
  const window = {};
  vm.runInNewContext(read("lab.js"), { window, document: {}, localStorage: store, navigator: {} });
  let course;
  window.Lab.start = (c) => { course = c; };
  vm.runInNewContext(read(file), { window });
  return { course, judge: window.Lab.judge };
}

function texts(x, path, out = []) {
  if (typeof x === "string") out.push([path, x]);
  else if (x && typeof x === "object" && !(x instanceof RegExp) && Object.prototype.toString.call(x) !== "[object RegExp]") Object.keys(x).forEach((k) => texts(x[k], path + "." + k, out));
  return out;
}
const SAME = /^(\.course)?\.(key|map)$|\.(id|where|kind|files\.\d+|src\.\d+\.\d|input\.\d+\.1|outTable\..*|more\.\d+\.1|want\..*|skip\..*|traps\.\d+\.0.*)$/;

for (const file of ["personalization-story.js", "full-flow.js"]) {
  if (file === "full-flow.js") {
    // This lab loads more products and sales into the same objects, then runs the insight again.
    db.exec(`INSERT INTO ssot__GoodsProduct__dlm SELECT * FROM lab_flow_products__dll;
      INSERT INTO ssot__SalesOrderProductEngagement__dlm SELECT event_id__c, event_time__c, device_id__c, order_id__c, product_id__c, quantity__c, unit_price__c, line_total__c FROM lab_flow_orders__dll`);
  }
  const { course, judge } = open(file);
  for (const [path, s] of texts(course, "")) {
    if (!SAME.test(path)) expect(s.split("|").length === 2 && s.split("|").every((x) => x.trim()), `${file}${path}: needs two languages: ${s.slice(0, 60)}`);
  }
  const ids = new Set(course.labs.map((l) => l.id));
  expect(ids.size === course.labs.length, file + ": lab ids are unique");
  for (const lab of course.labs) {
    const name = `${file} ${lab.id}`;
    lab.checks.forEach((c, i) => {
      if (["num", "table", "order"].includes(c.kind)) expect(judge(c, "") === null, name + ": empty input gives no verdict");
      if (c.kind === "num") {
        for (const s of [String(c.want), " " + c.want + " ", c.want.toLocaleString("en-US"), c.want.toLocaleString("de-DE"), c.want.toFixed(2)]) expect(judge(c, s).ok, `${name}: ${s} is right`);
        for (const s of [String(c.want + 1), "abc", "-" + c.want]) expect(!judge(c, s).ok, `${name}: ${s} is wrong`);
        for (const [n, why] of c.traps || []) { const r = judge(c, String(n)); expect(!r.ok && why.startsWith(r.text), `${name}: ${n} names its cause`); }
      }
      if (c.kind === "table") {
        const rows = Object.entries(c.want);
        const as = (cell, line, w = rows) => w.map(([l, n]) => [l, ...n].join(cell)).join(line);
        for (const s of [as("\t", "\n"), as(",", "\n"), as(" | ", "\n"), as("\n", "\n"), as("  ", "\n"), "channel\tx\n" + as("\t", "\r\n")]) expect(judge(c, s).ok, `${name} check ${i}: right rows pass: ${JSON.stringify(s).slice(0, 80)} ${judge(c, s).text}`);
        expect(!judge(c, as("\t", "\n", rows.slice(1))).ok, `${name} check ${i}: a missing row fails`);
        expect(!judge(c, as("\t", "\n", rows.map(([l, n], k) => [l, k ? n : [n[0] + 1, ...n.slice(1)]]))).ok, `${name} check ${i}: a wrong number fails`);
        for (const [t, why] of c.traps || []) { const r = judge(c, as("\t", "\n", Object.entries(t))); expect(!r.ok && why.startsWith(r.text), `${name} check ${i}: mistake names its cause`); }
      }
      if (c.kind === "order") {
        const right = c.want.map((x) => x[0]);
        expect(judge(c, right.join("\n")).ok && judge(c, c.want.map((x) => x[1]).join("\n")).ok && judge(c, right.slice(0, c.min).join(", ")).ok, name + ": right order passes");
        if (c.skip.length) expect(judge(c, right.concat("LAB-KAYAK").join("\n")).ok, name + ": the kayak does not matter");
        expect(!judge(c, right.slice().reverse().join("\n")).ok && !judge(c, right.slice(0, 2).join("\n")).ok && !judge(c, "hello").ok, name + ": wrong order fails");
        for (const [x, why] of c.traps) { const r = judge(c, [x[0]].concat(right).join("\n")); expect(!r.ok && why.startsWith(r.text), name + ": " + x[0] + " names its cause"); }
      }
      if (c.kind === "pick") expect(c.opts.some((o) => o[1]) && c.opts.every((o) => lab.route || !/\?/.test(c.q) || o.length === 3), name + ": the question has a right answer and reasons");
    });

    // The labs' SQL on the sample files. A lab's queries go with its checks in the order they appear.
    const results = [];
    for (const [title, sql] of lab.input || []) {
      if (!/^(SELECT|WITH)/.test(sql)) continue;
      const rows = db.prepare(sql).all().map((r) => Object.values(r));
      if (/^SQL of the insight/.test(title)) db.exec("CREATE TABLE Lab_Top_Sellers__cio AS " + sql);
      else results.push(rows);
    }
    const tables = lab.checks.filter((c) => c.kind === "table");
    if (tables.length) results.forEach((rows, k) => {
      const r = judge(tables[k], rows.map((x) => x.join("\t")).join("\n"));
      expect(r.ok && rows.length === Object.keys(tables[k].want).length, `${name}: SQL result passes its check: ${r.text} ${JSON.stringify(rows)}`);
    });
    else if (results.length === 1 && results[0].length === 1) results[0][0].forEach((n, k) => expect(judge(lab.checks[k], String(n)).ok, `${name}: ${lab.checks[k].q} is ${n}`));
    // The ranking the full-flow lab promises must be the one its data gives.
    const best = lab.checks.find((c) => c.kind === "order");
    if (course.key === "full-flow" && best && lab.outTable) {
      const rule = { web: "Price__c > 10", loop: "Price__c > 200 AND Category__c = 'Tents'" }[lab.id];
      const rows = db.prepare(`SELECT ssot__Id__c, SUM(ssot__OrderedQuantity__c) AS units FROM ssot__GoodsProduct__dlm JOIN ssot__SalesOrderProductEngagement__dlm ON ssot__ProductId__c = ssot__Id__c WHERE ${rule} GROUP BY 1 ORDER BY 2 DESC`).all().map((r) => Object.values(r));
      expect(judge(best, rows.map((r) => r[0]).join("\n")).ok, name + ": the data gives this order");
      lab.outTable.slice(1).forEach((r, k) => expect(r[1] === rows[k][0] && r[2] === rows[k][1], `${name}: shown units of ${r[1]}`));
    }

    // The table shown as expected output must say the same as the check.
    if (lab.outTable && tables.length === 1) { const r = judge(tables[0], lab.outTable.slice(1).map((x) => x.join("\t")).join("\n")); expect(r.ok, `${name}: shown output passes: ${r.text}`); }
    else if (lab.outTable && lab.outTable.length === 2) lab.outTable[1].forEach((n, k) => expect(judge(lab.checks[k], String(n)).ok, `${name}: shown output ${n}`));

    // API answers
    lab.checks.filter((c) => c.kind === "json").forEach((c, i) => {
      if (lab.id === "asked") {
        const say = (ids, point = "Lab_Chat_Recs") => judge(c, JSON.stringify({ personalizations: [{ personalizationPointName: point, data: ids.map((x) => ({ personalizationContentId: "LAB-" + x })) }] }));
        expect(say(["TENT", "FAMILY", "DOME", "TUNNEL"]).ok, name + ": four tents pass");
        expect(say(["TENT", "FAMILY", "DOME"]).ok, name + ": three tents pass, for a point that returns three");
        for (const [ids, point] of [[["TENT", "FAMILY", "LAMP", "PACK"]], [["FAMILY", "TENT", "DOME", "TUNNEL"]], [["TENT", "FAMILY"]], [[]], [["TENT", "FAMILY", "DOME", "TUNNEL"], "Other"]]) { const r = say(ids, point); expect(!r.ok && r.text, `${name}: ${ids} fails with a reason`); }
        expect(!judge(c, '{"personalizations":[]}').ok && !judge(c, '{"error":"x"}').ok, name + ": no decision fails");
        const home = judge(c, JSON.stringify({ personalizations: [{ personalizationPointName: "Lab_Chat_Recs", attributes: { Recs_Header: "Bestsellers right now" }, data: [{ ssot__Id__c: "LAB-TENT" }, { ssot__Id__c: "LAB-FAMILY" }, { ssot__Id__c: "LAB-LAMP" }] }] }));
        expect(!home.ok && /only one decision/.test(home.text), name + ": the home page's decision names its cause");
        return;
      }
      const point = { api: "Lab_Homepage_Recs", greeting: "Lab_Welcome", experiment: "Lab_Recs_Test" }[lab.id];
      const list = ["TENT", "LAMP", "PACK", "STOVE"].map((x) => ({ personalizationContentId: "LAB-" + x }));
      const header = lab.id === "greeting" ? "Hi camper, ready to camp?" : i ? "Popular with campers" : "Bestsellers right now";
      const answer = (data, h, p = point) => JSON.stringify({ personalizations: [{ personalizationPointName: p, data, attributes: { Header: h } }], requestId: "1" });
      expect(judge(c, answer(list, header)).ok, name + ": right answer passes");
      expect(judge(c, "% curl ...\n" + answer(list, header) + "\n%").ok, name + ": text around the JSON is ignored");
      const wrong = { "broken": answer(list, header).slice(0, 60), "not JSON": "hello", "no decision": '{"personalizations":[]}', "error": '{"error":"x"}', "other point": answer(list, header, "Other"), "other header": answer(list, "x") };
      if (lab.id !== "greeting") wrong["no products"] = answer([], header);
      if (lab.id === "api") { wrong["socks"] = answer([{ personalizationContentId: "LAB-SOCK" }].concat(list), header); wrong["wrong order"] = answer(list.slice().reverse(), header); }
      if (lab.id === "greeting") { wrong["placeholder"] = answer(list, "Hi [first name], ready to camp?"); wrong["empty name"] = answer(list, "Hi , ready to camp?"); }
      const said = Object.entries(wrong).map(([k, s]) => { const r = judge(c, s); expect(!r.ok && r.text, `${name}: ${k} fails with a reason`); return r.text; });
      if (process.argv.includes("-v")) console.log(name, said);
    });

    if (lab.route) {
      const flow = course.key === "full-flow", base = flow ? [0, 0, 0] : [1, 0, 0, "00D000000000001AAA"];
      const go = (k, v) => lab.route(base.map((x, i) => (i === k ? v : x))).ok;
      if (flow) expect(go(-1) && !go(0, 1) && !go(1, 1) && go(2, 1), name + ": route");
      else {
        expect(go(-1) && !go(1, 1) && !go(0, 3), name + ": route");
        expect(!go(2, 1) && !go(3, "-") && !go(3, "00D123"), name + ": route without the app or the id");
      }
    }
    const said = {
      agent: [["The Family tent for 4 ($349) fits them.", "Take the Camping lamp.", "The Two-person tent", "A nice tent"], ["Tents", "tent"]],
      buy: [["Order LAB-1767170000000 placed.", "LAB-FAMILY"]],
    }[lab.id];
    if (course.key === "full-flow" && said) lab.checks.filter((c) => c.kind === "text").forEach((c, i) => said[i].forEach((x, k) => expect(judge(c, x).ok === !k, `${name}: ${x}`)));
  }
}
// The sample shop sells what the two product files list, at the same prices, and has a picture for each.
{
  const shop = Object.fromEntries([...read("../shop/shop.js").matchAll(/\["(LAB-[A-Z]+)", "([^|"]+)\|[^"]+", (\d+)\]/g)].map((m) => [m[1], [m[2], m[3]]]));
  const rows = ["lab_products.csv", "lab_flow_products.csv"].flatMap((f) => read("labs/" + f).trim().split("\n").slice(1)).map((l) => l.split(","));
  expect(rows.length === Object.keys(shop).length, "shop: same number of products as the files");
  for (const [id, name, , price] of rows) {
    expect(shop[id] && shop[id][0] === name && shop[id][1] === price, "shop: " + id + " has the name and price of the file");
    expect(read("../shop/img/" + id + ".svg").startsWith("<svg"), "shop: picture of " + id);
  }
}

console.log(`${passed} checks passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
