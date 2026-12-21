'use strict';

/* 3. Implement function `contract(fn, ...types)` that wraps `fn` (first
argument) and checks types of arguments (all arguments except first and last)
and return value (last argument), throwing `TypeError` on mismatch. */

const contract = function(fn, ...types) {
  const returnType = types[types.length - 1];
  const argTypes = types.slice(0, -1);

  return function(...args) {
    for (let i = 0; i < argTypes.length; i++) {
      const expectedType = argTypes[i];
      const name = expectedType.name.toLowerCase();
      if (typeof args[i] !== name) {
        throw new TypeError(`Argument ${i} expected to be ${expectedType.name}`);
      }
    }

    const result = fn(...args);
    const expectedReturn = returnType.name.toLowerCase();
    if (typeof result !== expectedReturn) {
      throw new TypeError(`Return value expected to be ${returnType.name}`);
    }

    return result;
  };
};

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
const res1 = addNumbers(2, 3);
console.dir(res1);

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
const res2 = concatStrings('Hello ', 'world!');
console.dir(res2);
