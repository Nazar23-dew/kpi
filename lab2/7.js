'use strict';

// Property name can be changed for both const and let objects,
// but reassigning a new object reference works only with let (const throws TypeError)
function fn() {
  const constObj = { name: 'InitialConst' };
  let letObj = { name: 'InitialLet' };

  constObj.name = 'UpdatedConst';
  letObj.name = 'UpdatedLet';

  letObj = { name: 'NewObjectForLet' };

  return { constObj, letObj };
}

console.log(fn());
