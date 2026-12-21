'use strict';

// Implement function range(start, end) returning an array of numbers from [15, 30]
function range(start, end) {
  const result = [];
  for (let i = start; i <= end; i++) {
    result.push(i);
  }
  return result;
}

console.log(range(15, 30));
