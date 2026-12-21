'use strict';

/* 2. Improve the function from the previous task to remove multiple elements
from `array`: `removeElements(array, item1, ... itemN)`. */

const removeElements = function(array, ...items) {
  for (const item of items) {
    let index = array.indexOf(item);
    while (index !== -1) {
      array.splice(index, 1);
      index = array.indexOf(item);
    }
  }
};

const array1 = [1, 2, 3, 4, 5, 6, 7];
removeElements(array1, 5, 1, 6);
console.log(array1);

const array2 = ['Kiev', 'Beijing', 'Lima', 'Saratov'];
removeElements(array2, 'Lima', 'Berlin', 'Kiev');
console.log(array2);
