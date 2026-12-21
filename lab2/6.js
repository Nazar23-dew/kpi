'use strict';

// Calculate the average of two numbers
function average(a, b) {
  return (a + b) / 2;
}

// Calculate the square of a number
function square(x) {
  return x * x;
}

// Calculate the cube of a number
function cube(x) {
  return x * x * x;
}

// Call square and cube in a loop from 0 to 9, pass them to average, and return the array
function calculate() {
  const result = [];
  for (let i = 0; i <= 9; i++) {
    const sq = square(i);
    const cb = cube(i);
    result.push(average(sq, cb));
  }
  return result;
}

console.log(calculate());
