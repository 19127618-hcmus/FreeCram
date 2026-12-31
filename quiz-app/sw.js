// Service worker: lets the installed app open without a connection.
// Online, the site's own files always come from the network, so a release is seen at once. The saved
// copy is used only when the network fails or is very slow. Supabase calls are never touched.
"use strict";

var CACHE = "passforce-v1";
var BANK = "passforce-bank-v1"; // the questions, kept by boot.js
var FONTS = "passforce-fonts-v1";
var SLOW_MS = 5000;
var REFRESH_MS = 12 * 60 * 60 * 1000;
var STAMP = "saved-at"; // not a real file: when FILES were last saved

// Everything needed offline. Add new pages and scripts here.
var FILES = [
  "./", "exam.html", "learn/personalization.html", "learn/intelligence.html", "learn/braze.html", "learn/together.html",
  "learn/personalization-story.html", "learn/full-flow.html", "learn/lab.css", "learn/lab.js",
  "learn/labs/lab_products.csv", "learn/labs/lab_sales.csv", "learn/labs/lab_flow_products.csv",
  "shop/", "shop/shop.css", "shop/shop.js",
  "shop/img/LAB-TENT.svg", "shop/img/LAB-LAMP.svg",
  "shop/img/LAB-PACK.svg", "shop/img/LAB-STOVE.svg",
  "shop/img/LAB-MAT.svg", "shop/img/LAB-CHAIR.svg",
  "shop/img/LAB-HAMMOCK.svg", "shop/img/LAB-SOCK.svg",
  "shop/img/LAB-MUG.svg", "shop/img/LAB-KAYAK.svg",
  "shop/img/LAB-FAMILY.svg", "shop/img/LAB-DOME.svg", "shop/img/LAB-TUNNEL.svg",
  "learn/labs/lab_flow_orders.csv", "learn/labs/lab_flow_ads.csv",
  "learn/personalization-story.js", "learn/full-flow.js",
  "base.css", "style.css", "learn/learn.css",
  "theme.js", "config.js", "lessons.js", "cloud.js", "ui.js", "home.js", "boot.js", "app.js", "pwa.js",
  "learn/learn.js", "learn/together.css", "learn/together.js", "learn/play.css", "learn/play.js",
  "learn/intelligence-play.js", "learn/personalization-play.js",
  "data.js", // the bundled questions, which boot.js uses when the database can't be reached
  "manifest.webmanifest", "favicon.ico",
  "icons/icon.svg", "icons/favicon.svg", "icons/favicon-32.png", "icons/icon-192.png", "icons/apple-touch-icon.png",
];

// One copy per file: ?v=3 and ?exam=... don't matter, and index.html is the same page as "./".
function keyOf(url) {
  var u = new URL(url, self.registration.scope);
  return u.origin + u.pathname.replace(/\/index\.html$/, "/");
}

// Fetches all files first, so that a failure half way leaves the previous copy as it was.
function saveAll() {
  return Promise.all(FILES.map(function (f) {
    return fetch(keyOf(f), { cache: "no-cache" }).then(function (res) {
      if (!res.ok) throw new Error(f + ": HTTP " + res.status);
      return res;
    });
  })).then(function (all) {
    return caches.open(CACHE).then(function (cache) {
      return Promise.all(all.map(function (res, i) { return cache.put(keyOf(FILES[i]), res); }).concat(
        cache.put(keyOf(STAMP), new Response(String(Date.now())))
      ));
    });
  });
}

// Pages that were not opened lately, and data.js, would otherwise stay as they were on install.
function saveAgainIfOld() {
  return caches.open(CACHE)
    .then(function (cache) { return cache.match(keyOf(STAMP)); })
    .then(function (res) { return res ? res.text() : "0"; })
    .then(function (at) { if (Date.now() - Number(at) > REFRESH_MS) return saveAll(); })
    .catch(function () { /* no connection: next time */ });
}

function networkFirst(event) {
  var key = keyOf(event.request.url);
  var saved = caches.open(CACHE).then(function (cache) { return cache.match(key); });
  var network = fetch(event.request).then(function (res) {
    if (res.ok && !res.redirected && res.status === 200) {
      var copy = res.clone();
      event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.put(key, copy); }).catch(function () { /* storage full */ }));
    }
    return res;
  });
  var slow = new Promise(function (resolve) { setTimeout(resolve, SLOW_MS); })
    .then(function () { return saved; })
    .then(function (res) { return res || network; });
  return Promise.race([network, slow]).catch(function (err) {
    return saved.then(function (res) { if (res) return res; throw err; });
  });
}

function savedFont(event) {
  return caches.open(FONTS).then(function (cache) {
    return cache.match(event.request).then(function (hit) {
      return hit || fetch(event.request).then(function (res) {
        if (res.ok || res.type === "opaque") event.waitUntil(cache.put(event.request, res.clone()).catch(function () { /* storage full */ }));
        return res;
      });
    });
  });
}

self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(saveAll());
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (names) {
    return Promise.all(names.filter(function (n) { return n.indexOf("passforce-") === 0 && n !== CACHE && n !== FONTS && n !== BANK; })
      .map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin === self.location.origin) {
    e.respondWith(networkFirst(e));
    if (e.request.mode === "navigate") e.waitUntil(saveAgainIfOld());
  } else if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(savedFont(e));
  }
});
