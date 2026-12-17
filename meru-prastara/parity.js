/*
 * Pascal's triangle (Meru Prastara) parity.
 *
 * Row and position are 1-based, as participants see them:
 *   row 1 has 1 cell, row 2 has 2 cells, ... row R has R cells.
 * Inside, n = row - 1 and k = position - 1, so the value is C(n, k).
 *
 * Lucas' theorem for modulus 2: C(n, k) is odd exactly when every bit set
 * in k is also set in n, that is (n & k) === k.
 * This avoids huge numbers and is exact for any row count.
 */
(function (root) {
  function isValid(row, pos, maxRows) {
    return (
      Number.isInteger(row) &&
      Number.isInteger(pos) &&
      row >= 1 &&
      row <= maxRows &&
      pos >= 1 &&
      pos <= row
    );
  }

  function isOdd(row, pos) {
    var n = row - 1;
    var k = pos - 1;
    return (n & k) === k;
  }

  function counts(rows) {
    var odd = 0;
    var total = (rows * (rows + 1)) / 2;
    for (var r = 1; r <= rows; r++) {
      for (var p = 1; p <= r; p++) {
        if (isOdd(r, p)) odd++;
      }
    }
    return { total: total, odd: odd, even: total - odd };
  }

  var api = { isValid: isValid, isOdd: isOdd, counts: counts };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Pascal = api;
})(typeof window !== "undefined" ? window : globalThis);
