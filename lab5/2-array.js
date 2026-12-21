'use strict';

/* 2. Implement function `array()` creating a functional object that stores
an array in its closure and provides:
- `a(i)` to get element by index
- `a.push(value)` to append element
- `a.pop()` to remove and return last element */

const array = function() {
  const data = [];

  const getItem = function(index) {
    return data[index];
  };

  getItem.push = function(value) {
    data.push(value);
  };

  getItem.pop = function() {
    return data.pop();
  };

  return getItem;
};

const arr = array();

arr.push('first');
arr.push('second');
arr.push('third');

console.log(arr(0));
console.log(arr(1));
console.log(arr(2));

console.log(arr.pop());
console.log(arr.pop());
console.log(arr.pop());

console.log(arr.pop());
