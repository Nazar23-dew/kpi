'use strict';

/* 4. Implement object introspection:
- Iterate over all keys of object `iface`
- Pick keys of functional type
- For each function get the number of arguments
- Store results in a two-dimensional array */

const introspect = function(iface) {
  const methods = [];
  for (const key in iface) {
    if (typeof iface[key] === 'function') {
      methods.push([key, iface[key].length]);
    }
  }
  return methods;
};

const iface = {
  m1: (x) => [x],
  m2: function(x, y) {
    return [x, y];
  },
  m3(x, y, z) {
    return [x, y, z];
  },
};

console.log(introspect(iface));
