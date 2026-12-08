const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const source = fs.readFileSync(path.join(__dirname, "../src/front/js/component/caseRecords.js")).toString("base64");
const load = import("data:text/javascript;base64," + source);
const cases = [
  ["legacy blank has no implied promise", null, [], ""],
  ["gum photos alone do not count as scans", null, [{"scan name":"gum.jpg"},{name:"detail.PNG"}], ""],
  ["office-reported digital delivery with no attachment", "digital_separate", [], "Digital scan reported sent separately"],
  ["scan attachment and physical expectation", "physical", [{"scan name":"upper.STL"},{"scan name":"gum.jpg"}], "Digital scans attached · Physical impressions expected"],
  ["ZIP attachment does not promise a usable scan", null, ["export.ZIP"], "ZIP attached (contents not checked)"],
  ["separate digital and physical records", "both", [], "Digital scan reported sent separately · Physical impressions expected"],
  ["explicit promise that records will follow", "to_follow", [], "Records to follow"],
];
for (const [label, method, attachments, expected] of cases) {
  test(label, async () => assert.equal((await load).recordsSummary(method, attachments), expected));
}
