/*
## PROBLEM
Input: string that depicts phone number
Output: string number that represents cleaned phone number

Rules:
- anything other than digits should be ignored (e.g. spaces, dash, dot, parentheses)
- Bad numbers:
  - less than 10 digits
  - 11 digits but first number is not 1
  - more than 11 digits
- Good number:
  - 10 digits
  - 11 digits and the first number is 1; trim and use last 10 digits
- If it is a bad digits, return 10 0's

## EXAMPLES / TEST CASES
console.log(cleanNumber('-13325-442302') === 3325442302)
console.log(cleanNumber('-1133./25-442302') === 0000000000)
console.log(cleanNumber('-2302') === 0000000000)
console.log(cleanNumber('-13./25-442302') === 1325442302)
console.log(cleanNumber('--000./000-0001') === 0000000001)

## DATA STRUCTURES
- Regex to clean input string
- Array to store each number

## Algorithm
0. If string < 10 return 10 0's
1. Clean string using regex by replacing anything that isn't a number with ''
2. Check the string length:
    - If string length < 10 or > 11 return 10 0's
    - If string length === 11 and first number is a 1
      - return last 10 digits
    - If string length === 10:
      - return the string
*/

function cleanNumber(string) {
  const BAD_NUMBER = '0000000000';
  if (string.length < 10) return BAD_NUMBER;

  const regex = /[^0-9]/g
  string = string.replace(regex, '')
  if (string.length < 10 || string.length > 11) {
    return BAD_NUMBER
  } else if (string.length === 11 && string[0] === '1') {
    return string.slice(1)
  } else {
    return string
  }

}


console.log(cleanNumber('-13325-442302') === '3325442302')
console.log(cleanNumber('-1133./25-442302') === '0000000000')
console.log(cleanNumber('-2302') === '0000000000')
console.log(cleanNumber('-13./25-442302') === '1325442302')
console.log(cleanNumber('--000./000-0001') === '0000000001')
console.log(cleanNumber('') === '0000000000')