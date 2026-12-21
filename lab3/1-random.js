'use strict';

/* 1. Implement function `random(min, max)` returning a pseudo-random value
from `min` to `max`. Use `Math.random()` and `Math.floor()`.
When called as `random(max)`, assume `min = 0`. */

const random = function(min, max) {
  if (max === undefined) {
    max = min;
    min = 0;
  }
  return min + Math.floor(Math.random() * (max - min + 1));
};

console.log(random(10, 20));
console.log(random(10));
