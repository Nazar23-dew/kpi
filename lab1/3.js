'use strict';

const array = [
  true,
  typeof (1 / 0),
  'hello',
  5,
  { name: 'ben' },
  NaN,
  [1, 2, 3],
  undefined,
  12,
  null,
  -200,
  'EGYPT',
  false,
  false,
  'word',
  null,
];

const hash = {};

for (const item of array) {
  const key = typeof item;
  if (hash[key] === undefined) {
    hash[key] = 1;
  } else {
    hash[key]++;
  }
}

console.log({ hash });
