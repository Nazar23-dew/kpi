'use strict';

/* 1. Implement function `iterate(object, callback)` that iterates over all
keys of the passed object, calling `callback` for each with contract
`callback(key, value, object)`. */

const iterate = function(object, callback) {
  for (const key of Object.keys(object)) {
    callback(key, object[key], object);
  }
};

const obj = { a: 1, b: 2, c: 3 };
iterate(obj, (key, value) => {
  console.log({ key, value });
});
