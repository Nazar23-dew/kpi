'use strict';

/* 3. Convert an IPv4 address into a number containing 4 bytes shifted left
using bitwise shift:
- 1st byte shifted 3 times by 8 bits left
- 2nd byte shifted 2 times by 8 bits left
- 3rd byte shifted 1 time by 8 bits left
- 4th byte not shifted
Use default argument value `'127.0.0.1'` and optimize with `Array.prototype.reduce`. */

const ipToInt = function(ip = '127.0.0.1') {
  return ip
    .split('.')
    .map((part) => Number(part))
    .reduce((acc, byte, index) => acc + (byte << ((3 - index) * 8)), 0);
};

console.log(ipToInt('127.0.0.1'));
console.log(ipToInt('10.0.0.1'));
console.log(ipToInt('192.168.1.10'));
console.log(ipToInt('165.225.133.150'));
console.log(ipToInt('0.0.0.0'));
console.log(ipToInt('8.8.8.8'));
