'use strict';

/* 2. Implement right-to-left function composition (without recursion)
that suppresses errors if composed functions throw them, finishes execution
with `undefined`, and allows subscribing to errors via `f.on('error', e => ...)`. */

const compose = function(...fns) {
  const errorHandlers = [];

  const composed = function(x) {
    let result = x;
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        if (typeof fns[i] !== 'function') {
          throw new Error('All arguments to compose must be functions');
        }
        result = fns[i](result);
      }
      return result;
    } catch (error) {
      for (const handler of errorHandlers) {
        handler(error);
      }
      return undefined;
    }
  };

  composed.on = function(event, handler) {
    if (event === 'error' && typeof handler === 'function') {
      errorHandlers.push(handler);
    }
    return composed;
  };

  return composed;
};

const inc = (x) => ++x;
const twice = (x) => x * 2;
const cube = (x) => x ** 3;

const f = compose(cube, twice, inc);
f.on('error', (e) => {
  console.log('Error caught:', e.message);
});

console.log(f(5));
