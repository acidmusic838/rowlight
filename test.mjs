// Run from the project directory with Node.js 18+ using node test.mjs
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const html=readFileSync(new URL("./index.html",import.meta.url),"utf8");
const source=html.split("<script>")[1].split("const get=id")[0];
const {parseCSV,inspect}=Function(source+";return {parseCSV,inspect}")();
assert.deepEqual(parseCSV('\uFEFFa,b\r\n"x,y","a""b\nc"\r\n'),[['a','b'],['x,y','a"b\nc']]);
assert.deepEqual(parseCSV("a,b\r1,"),[["a","b"],["1",""]]);
assert.throws(()=>parseCSV('a,b\n"broken'),/Unclosed/);
assert.throws(()=>parseCSV('a,b\n"x"z'),/Unexpected/);
assert.throws(()=>inspect("a,b"),/header/);
assert.equal(inspect("A,a,\n1,2,3").issues.length,2);
assert.equal(inspect("a,b\n1,2\n3,4").issues.length,0);
const result=inspect("Item,Price,Zone\nTea,12,East\nTea,12,East\nCoffee,18,\nMilk,9, South\nJuice,unknown,West\nRice,4");
assert.deepEqual(result.issues.map(r=>r[1]),["Duplicate","Blank","Spacing","Type","Width"]);
assert.equal(result.flagged,5);
assert.equal(result.rows,6);
assert.ok(!JSON.stringify(result).includes("Coffee"));
console.log("All 11 checks passed.");
