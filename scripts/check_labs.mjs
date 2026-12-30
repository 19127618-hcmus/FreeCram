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
table("lab_ads_model__dlm", "lab_ads.csv");
table("ssot__GoodsProduct__dlm", "lab_products.csv", (h) => ({ product_id: "ssot__Id__c", price: "Price__c" })[h] || h);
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

for (const file of ["personalization-story.js", "intelligence-story.js"]) {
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
        expect(judge(c, right.join("\n")).ok && judge(c, c.want.map((x) => x[1]).join("\n")).ok && judge(c, right.slice(0, 3).join(", ")).ok, name + ": right order passes");
        expect(judge(c, right.concat("LAB-KAYAK").join("\n")).ok, name + ": the kayak does not matter");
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
    if (lab.id === "mess") {
      const rows = results[0], fb = rows.filter((r) => /^f/i.test(r[0]));
      [rows.length, fb.length, fb.reduce((a, r) => a + r[1], 0)].forEach((n, k) => expect(judge(lab.checks[k], String(n)).ok, `${name}: ${n}`));
    }
    if (lab.id === "names") expect(judge(lab.checks[1], String(results[0].reduce((a, r) => a + r[1], 0))).ok, name + ": total");

    // The table shown as expected output must say the same as the check.
    if (lab.outTable && tables.length === 1) { const r = judge(tables[0], lab.outTable.slice(1).map((x) => x.join("\t")).join("\n")); expect(r.ok, `${name}: shown output passes: ${r.text}`); }
    else if (lab.outTable && lab.outTable.length === 2) lab.outTable[1].forEach((n, k) => expect(judge(lab.checks[k], String(n)).ok, `${name}: shown output ${n}`));

    // API answers
    lab.checks.filter((c) => c.kind === "json").forEach((c, i) => {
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
      const base = course.key === "personalization" ? [1, 0, 0, "00D000000000001AAA"] : [0, 0, 0];
      const go = (k, v) => lab.route(base.map((x, i) => (i === k ? v : x))).ok;
      expect(go(-1) && !go(1, 1) && !go(0, course.key === "personalization" ? 3 : 2), name + ": route");
      if (course.key === "personalization") expect(!go(2, 1) && !go(3, "-") && !go(3, "00D123"), name + ": route without the app or the id");
      else expect(go(2, 1), name + ": route without MI");
    }
  }
}
// The sample shop sells what lab_products.csv lists, at the same prices, and has a picture for each.
{
  const shop = Object.fromEntries([...read("../shop/shop.js").matchAll(/\["(LAB-[A-Z]+)", "([^|"]+)\|[^"]+", (\d+)\]/g)].map((m) => [m[1], [m[2], m[3]]]));
  const rows = read("labs/lab_products.csv").trim().split("\n").slice(1).map((l) => l.split(","));
  expect(rows.length === Object.keys(shop).length, "shop: same number of products as the file");
  for (const [id, name, , price] of rows) {
    expect(shop[id] && shop[id][0] === name && shop[id][1] === price, "shop: " + id + " has the name and price of the file");
    expect(read("../shop/img/" + id + ".svg").startsWith("<svg"), "shop: picture of " + id);
  }
}

console.log(`${passed} checks passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
