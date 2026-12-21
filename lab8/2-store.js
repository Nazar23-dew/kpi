'use strict';

/* 2. Implement function `store(value)` that saves a value in the closure
of a returned function and returns that value from closure when called. */

const store = function(value) {
  return function() {
    return value;
  };
};

const read = store(5);
const value = read();
console.log(value);
