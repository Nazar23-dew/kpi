'use strict';

/* 5. Implement function `sum(...args)` that sums all its arguments
using `Array.prototype.reduce()`. */

const sum = function(...args) {
  return args.reduce((acc, num) => acc + num, 0);
};

const a = sum(1, 2, 3);
const b = sum(0);
const c = sum();
const d = sum(1, -1, 1);
const e = sum(10, -1, -1, -1);

console.log({ a, b, c, d, e });
