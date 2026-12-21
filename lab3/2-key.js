'use strict';

/* 2. Implement function `generateKey(length, characters)` returning a string
of random characters from `characters` of length `length`. */

const generateKey = function(length, characters) {
  let key = '';
  const maxIndex = characters.length - 1;
  for (let i = 0; i < length; i++) {
    const index = Math.floor(Math.random() * (maxIndex + 1));
    key += characters[index];
  }
  return key;
};

const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
const key = generateKey(16, characters);
console.log(key);
