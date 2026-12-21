'use strict';

/* 1. Implement function `seq(...args)` using closures and chaining.
It can be chained with an arbitrary number of functions, and the first call
with a `Number` value triggers execution of the previously passed functions
in reverse order. */

const seq = function(...fns) {
  return function(arg) {
    if (typeof arg === 'number') {
      let value = arg;
      for (let i = fns.length - 1; i >= 0; i--) {
        value = fns[i](value);
      }
      return value;
    }
    return seq(...fns, arg);
  };
};

console.log(seq((x) => x + 7)((x) => x * 2)(5));
console.log(seq((x) => x * 2)((x) => x + 7)(5));
console.log(seq((x) => x + 1)((x) => x * 2)((x) => x / 3)((x) => x - 4)(7));
```[cite: 22]


