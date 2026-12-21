'use strict';

/* 3. Implement function `sum(...args)` that sums all its arguments
using a `while` loop. */

const sum = function(...args) {
  let total = 0;
  let i = 0;
  while (i < args.length) {
    total += args[i];
    i++;
  }
  return total;
};

const a = sum(1, 2, 3);
const b = sum(0);
const c = sum();
const d = sum(1, -1, 1);
const e = sum(10, -1, -1, -1);

console.log({ a, b, c, d, e });
