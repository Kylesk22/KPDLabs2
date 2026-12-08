const {readFileSync}=require("node:fs");
const assert=require("node:assert/strict");
const {test}=require("node:test");
const s=readFileSync("src/front/js/component/CreateOrder.js","utf8");
const section=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const summary=Function(section("    function bridgeSummary(", "    function bridgeHandler(")+"\nreturn bridgeSummary")();
const expression=s.match(/"note": (\[note, currentBridgeSummary,.*?\]),?/);
const expressionSource=s.split(/\r?\n/).find(l=>l.includes('"note": [note, currentBridgeSummary')).trim().slice(8,-1);
const serialize=Function("note","currentBridgeSummary","doctorDueDate","return "+expressionSource);
const text="Bridge: Doctor instruction; keep this verbatim.\nPlease call if needed.";
test("removing a pontic removes the generated note but preserves all doctor instructions",()=>{
  const chart={13:"abutment",14:"pontic",15:"abutment"};
  assert.match(serialize(text,summary(chart),null),/Pontics: #14/);
  delete chart[14];
  assert.equal(serialize(text,summary(chart),null),text);
});
test("with another pontic remaining, the generated note keeps only selected teeth and appointment date",()=>{
  const chart={13:"abutment",12:"abutment",10:"pontic",11:"pontic",9:"crown"};
  delete chart[11];
  assert.equal(serialize(text,summary(chart),"2026-12-18"),
      text+"\nBridge: #10-12-13 (Abutments: #12, #13, Pontics: #10)\nPatient Appointment Date: 2026-12-18");
});
