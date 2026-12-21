'use strict';

/* 4. Implement function `sum(...args)` that sums all its arguments
using a `do..while` loop. */

const sum = function(...args) {
  if (args.length === 0) {
    return 0;
  }
  let total = 0;
  let i = 0;
  do {
    total += args[i];
    i++;
  } while (i < args.length);
  return total;
};

const a = sum(1, 2, 3);
const b = sum(0);
const c = sum();
const d = sum(1, -1, 1);
const e = sum(10, -1, -1, -1);

console.log({ a, b, c, d, e });
