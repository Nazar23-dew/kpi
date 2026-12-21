'use strict';

/* 7. Iterate over a dictionary object with birth and death years using `for..in`
and return a dictionary with life durations. */

const ages = function(persons) {
  const result = {};
  for (const person in persons) {
    result[person] = persons[person].died - persons[person].born;
  }
  return result;
};

const persons = {
  lenin: { born: 1870, died: 1924 },
  mao: { born: 1893, died: 1976 },
  gandhi: { born: 1869, died: 1948 },
  hirohito: { born: 1901, died: 1989 },
};

console.log(ages(persons));
