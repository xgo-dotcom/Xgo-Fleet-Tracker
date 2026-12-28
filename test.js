// Xgo Fleet Tracker v1000.0 — jsdom tests (Xgo new specifications v1000.0)
// Run: node test.js  (needs jsdom: npm install jsdom, or NODE_PATH to a jsdom install)
"use strict";
const fs = require("fs");
const path = require("path");
let JSDOM, VirtualConsole;
try { ({ JSDOM, VirtualConsole } = require("jsdom")); }
catch (e) { ({ JSDOM, VirtualConsole } = require(path.join(process.env.HOME, "workspace/test-v130/node_modules/jsdom"))); }
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
let pass = 0, fail = 0;
function check(name, cond) { if (cond) { pass++; console.log("PASS", name); } else { fail++; console.log("FAIL", name); } }
const errors = [];
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => { const m = String((e && e.message) || e); if (/scrollTo|scrollIntoView|getContext|canvas|Not implemented/i.test(m)) return; errors.push(m); });
const dom = new JSDOM(html, { runScripts: "dangerously", url: "http://localhost/", pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window, d = w.document;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function specChecks(limitWord) {
  check("spec v1000.0 in title and visible on page", d.title.includes("v1000.0") && d.body.textContent.includes("v1000.0"));
  check("spec viewport meta (phone-first)", !!d.querySelector("meta[name=viewport]"));
  check("spec left icon rail with labelled buttons", d.querySelectorAll(".xgo-rail button").length >= 4 && [...d.querySelectorAll(".xgo-rail button")].every((b) => b.getAttribute("aria-label") && b.getAttribute("data-xgo-target")));
  check("spec rail buttons click without throwing", (() => { try { d.querySelectorAll(".xgo-rail button").forEach((b) => b.click()); return true; } catch (e) { return false; } })());
  const help = d.getElementById("xgo-help");
  check("spec help: steps, honest limits, privacy, licence", !!help && help.textContent.includes("How to use") && help.textContent.includes("Honest limits") && help.textContent.includes("privacy") && help.textContent.includes("All Rights Reserved") && help.textContent.includes(limitWord));
  check("spec phone css: rail padding + no overflow-x", html.includes("padding-left:56px") && html.includes("overflow-x:hidden") && html.includes(".xgo-rail{position:fixed;left:0"));
}

(async () => {
  specChecks("no real GPS");
  check("demo-only labelling: no real GPS/tracking", d.body.textContent.includes("DEMO DATA ONLY") && d.body.textContent.includes("no real GPS"));
  check("6 demo vehicles, 3 active", d.getElementById("fleetList").children.length === 6 && d.getElementById("statActive").textContent.trim() === "3 of 6");
  check("simulation running at tick 0", d.getElementById("simStatus").textContent.includes("Tick 0"));
  d.getElementById("pauseBtn").click();
  check("pause simulation", d.getElementById("simStatus").textContent.includes("paused"));
  d.getElementById("stepBtn").click();
  check("step once advances to tick 1", d.getElementById("simStatus").textContent.includes("Tick 1"));
  const s = d.getElementById("searchInput");
  s.value = "Van"; s.dispatchEvent(new w.Event("input", { bubbles: true }));
  check("fleet search Van narrows list", d.getElementById("fleetList").children.length === 2 && d.getElementById("fleetList").textContent.includes("Delivery Van 1"));
  s.value = ""; s.dispatchEvent(new w.Event("input", { bubbles: true }));
  check("clearing fleet search restores 6", d.getElementById("fleetList").children.length === 6);
  check("trip history rows + total km", d.querySelectorAll("#tripRows tr").length >= 1 && d.getElementById("tripTotalKm").textContent.includes("km"));
  check("3 pre-loaded demo parcels", d.getElementById("postalList").children.length === 3);
  const ps = d.getElementById("postalSearchInput");
  ps.value = "XGO-DEMO-1001"; ps.dispatchEvent(new w.Event("input", { bubbles: true }));
  check("postal search finds demo parcel", d.getElementById("postalList").children.length === 1 && d.getElementById("postalList").textContent.includes("XGO-DEMO-1001"));
  check("demo alerts listed with acknowledge buttons", d.getElementById("alerts").children.length >= 1 && d.getElementById("alerts").textContent.includes("Acknowledge"));
  check("google maps embed is the only external load, disclosed in help", html.includes("maps.google.com") && d.getElementById("xgo-help").textContent.includes("Google Maps"));
  check("no fetch/XHR/WebSocket in app code", !/fetch\(|XMLHttpRequest|new WebSocket/.test(html.replace(/no fetch\/XHR\/WebSocket/g, "")));
  check("no JS errors", errors.length === 0);
  console.log("\n" + pass + " passed, " + fail + " failed, " + errors.length + " JS errors");
  if (errors.length) console.log(errors);
  w.close(); process.exit(fail || errors.length ? 1 : 0);
})();
