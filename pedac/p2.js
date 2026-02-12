/*
## PROBLEM: Luhn Forumla
- Input: string (numbers & potentiall non-numeric characters)
- Output: boolean (true / false)

- Rules:
  - validate number against provided check digit, must pass test
  - right to left: double value of every 2nd digit
    - if digit becomes >= 10, subtract 9 from result
  - find the checksum by getting the sum of all the digits
  - VALID NUMBER: if checksum ends in 0 (total % 10 === 0)
  - ignore non-numeric characters

## EXAMPLES & TEST CASES

console.log(validLuhn('') === false)
console.log(validLuhn('2') === false)
console.log(validLuhn('42') === true)
console.log(validLuhn('1111') === false)
console.log(validLuhn('8763') === true)
console.log(validLuhn('004 00 2) === true)
console.log(validLuhn('2323 2005 7766 3554' === true))

## DATA STRUCTURES
- cleaned string
- array to double every 2nd digit from the right
- reduce method to get checksum

## ALGORITHM
1. Clean the string to only include digits
2. Return false if empty string
3. Convert the string to an array of digits
4. Map: double every other digit starting from the right
  - reverse the array
  - if digit is at an odd index, double it
  - if digit >= 10, subtract 9
  - return digit
5. Reduce: get the sum of all the digits
6. Return sum % 10 === 0 (true or false)
*/

function validLuhn(string) {
  if (!string) return false;
  const regex = /\D/g
  numbers = string.replace(regex, '').split('').reverse()
  let sum = 0;

  numbers.forEach((num, idx) => {
    num = Number(num)
    if (idx % 2 === 1) {
      num *= 2
      num = num >= 10 ? num - 9 : num
    }
    sum += num
  })
  return sum
}

function addCheckSum(string) {
  if (validLuhn(string) % 10 === 0){
    return string;
  }
  let sum = validLuhn(string + '0');
  let diff = 10 - (sum % 10);
  return string + diff
}


// console.log(validLuhn('') === false)
// console.log(validLuhn('2') === false)
// console.log(validLuhn('42') === true)
// console.log(validLuhn('1111') === false)
// console.log(validLuhn('8763') === true)
// console.log(validLuhn('004 00 2') === true)
// console.log(validLuhn('2323 2005 7766 3554') === true)
console.log(addCheckSum('2323 2005 7766 355') === '2323 2005 7766 3554')
console.log(addCheckSum('2323 2005 7766 3554') === '2323 2005 7766 3554')