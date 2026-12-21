'use strict';

/* 4. Function `difference(array1, array2)` should find the difference
between arrays, returning a new array with values present in `array1`
but not in `array2`. */

const difference = function(array1, array2) {
  const result = [];
  for (const item of array1) {
    if (!array2.includes(item)) {
      result.push(item);
    }
  }
  return result;
};

const nums1 = [7, -2, 10, 5, 0];
const nums2 = [0, 10];
console.log(difference(nums1, nums2));

const cities1 = ['Beijing', 'Kiev'];
const cities2 = ['Kiev', 'London', 'Baghdad'];
console.log(difference(cities1, cities2));

