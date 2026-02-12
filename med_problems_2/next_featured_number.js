/*
- multiple of 7, odd
- digits occur once each
*/


function featured(number) {
  const BASE_NUM = 7;
  let multiple = 1;
  let featuredNum = BASE_NUM * multiple;

  while (featuredNum <= number || featuredNum % 2 === 0 || !uniqueNumbers(featuredNum)) {
    if (featuredNum > 9876543201) return 'There is no possible number that fulfills those requirements.'
    multiple += 1
    featuredNum = BASE_NUM * multiple;
  }

  return featuredNum;

}

function uniqueNumbers(num) {
  let numString = num.toString()
  return numString.length === new Set(numString).size

}

console.log(featured(12))
// featured(20);           // 21
// featured(21);           // 35
// featured(997);          // 1029
// featured(1029);         // 1043
// featured(999999);       // 1023547
// featured(999999987);    // 1023456987
// featured(9876543186);   // 9876543201
// featured(9876543200);   // 9876543201
console.log(featured(9876543201));   // "There is no possible number that fulfills those requirements."