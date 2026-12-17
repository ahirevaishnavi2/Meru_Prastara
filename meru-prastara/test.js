// Run with: node test.js
const assert = require("assert");
const Pascal = require("./parity.js");

// Brute force: build Pascal's triangle with BigInt and compare parity.
const R = 120;
let prev = [1n];
for (let row = 1; row <= R; row++) {
  const cur = row === 1 ? [1n] : [1n, ...prev.slice(1).map((v, i) => prev[i] + v), 1n];
  for (let pos = 1; pos <= row; pos++) {
    assert.strictEqual(Pascal.isOdd(row, pos), cur[pos - 1] % 2n === 1n, `row ${row} pos ${pos}`);
  }
  prev = cur;
}

// Numbers quoted in the proposal slides.
assert.deepStrictEqual(Pascal.counts(25), { total: 325, odd: 139, even: 186 });
assert.deepStrictEqual(Pascal.counts(37), { total: 703, odd: 265, even: 438 });
assert.deepStrictEqual(Pascal.counts(43), { total: 946, odd: 317, even: 629 });

// Validation.
assert(Pascal.isValid(1, 1, 43));
assert(Pascal.isValid(43, 43, 43));
assert(!Pascal.isValid(0, 1, 43));
assert(!Pascal.isValid(44, 1, 43));
assert(!Pascal.isValid(5, 6, 43));
assert(!Pascal.isValid(NaN, 1, 43));

console.log("All checks passed.");
