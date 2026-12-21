'use strict';

// Array of objects with name and phone fields
const phonebook = [
  { name: 'Marcus Aurelius', phone: '+380445554433' },
  { name: 'Seneca', phone: '+380445554434' },
  { name: 'Epictetus', phone: '+380445554435' },
];

// Find phone number by name using a for loop
function findPhoneByName(name) {
  for (let i = 0; i < phonebook.length; i++) {
    if (phonebook[i].name === name) {
      return phonebook[i].phone;
    }
  }
  return undefined;
}

console.log(findPhoneByName('Marcus Aurelius'));
