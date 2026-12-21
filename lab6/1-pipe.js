'use strict';

/* 1. Write a `pipe` function that composes arguments passed to it from left
to right: `const pipe = (...fns) => x => ...`. If at least one argument is
not of functional type, `pipe` should throw an error immediately. */

const pipe = function(...fns) {
  for (const fn of fns) {
    if (typeof fn !== 'function') {
      throw new Error('All arguments to pipe must be functions');
    }
  }
  return function(x) {
    return fns.reduce((acc, fn) => fn(acc), x);
  };
};

const inc = (x) => ++x;
const twice = (x) => x * 2;
const cube = (x) => x ** 3;

const f1 = pipe(inc, twice, cube);
console.log(f1(5));

const f2 = pipe(inc, inc);
console.log(f2(7));
