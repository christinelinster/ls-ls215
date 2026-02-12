/*
## PROBLEM: SWAP
- Input: string (numbers, letters, other chars)
- Output: new string (swapped numbers and letters)

- Rules:
  - From left to right:
    - swap each occurence of letter/number with number/letter
    - if there is more of one type, add to the new string as is
      - '1234ab' => 'ab3412'
  - Always 1 argument provided that will be a string
  - string can contain other characters => should just be added as is in current position
  - Empty string => ""
  - if char is not a number or letter, then you maintain its index position
  - new array will be same length as input string

## EXAMPLES & TEST CASES
console.log(swap("1a2b3c") === "a1b2c3"); // true
console.log(swap("abcd123") === "123dabc"); // true
console.log(swap("12345hi") === "hi34512"); // true
console.log(swap("12345") === "12345"); // true
console.log(swap("hi") === "hi"); // true
console.log(swap("") === ""); // true
console.log(swap() === ""); // true
console.log(swap("12-5a,c") === "ac-51,2"); // true
console.log(swap("1:4:3:a:6:c:3") === "a:c:3:1:6:4:3"); // true
console.log(swap("A34B123") === "3AB4123"); // true
console.log(swap("-$,.") === "-$,."); // true

## DATA STRUCTURES
- count of letters, count of numbers
- array of numbers
- array of letters
- array of result => join into string to return
- indexOf => get index of chars im swapping

## ALGORITHM
1. If input is empty (no args, "") => ""
2. If input doesn't have letters or numbers, return string as is
3. Create 3 arrs:
  - numbers array:  match all numbers in the input string
  - letters array: match all letters in the input string
  - result (same length as the input string)
4. If numbers array is empty, return string
5. If letters array is empty, return string
6. For each char in input string (arr):
  - If char is not a letter or number:
    - add to result array
  - else if it is a letter:
    - if numbers array isn't empty:
      - shift number, and add to result arr
  - if it is a number:
    - if letter array isn't empty
      - shift letter, and add to result arr
7. return result array, joined to become a string

*/

function swap(string) {
  if (!string) return ""
  const lettersAndNumbers = /[\da-z]/g
  const isLetter = char => /[a-z]/i.test(char)
  const isDigit = char => /\d/.test(char)

  if (!string.match(lettersAndNumbers)) return string;

  let stringArr = string.split('')
  let numbers = stringArr.filter(isDigit)
  let letters = stringArr.filter(isLetter)

  if (numbers.length === 0 || letters.length === 0) return string;

  let result = stringArr.map(char => {
    if (isLetter(char) && numbers.length > 0) {
      char = numbers.shift()
    } else if (isDigit(char) && letters.length > 0) {
      char = letters.shift()
    }
    return char
  })

  return result.join('')

}
console.log(swap("1a2b3c") === "a1b2c3"); // true
console.log(swap("abcd123") === "123dabc"); // true
console.log(swap("12345hi") === "hi34512"); // true
console.log(swap("12345") === "12345"); // true
console.log(swap("hi") === "hi"); // true
console.log(swap("") === ""); // true
console.log(swap() === ""); // true
console.log(swap("12-5a,c") === "ac-51,2"); // true
console.log(swap("1:4:3:a:6:c:3") === "a:c:3:1:6:4:3"); // true
console.log(swap("A34B123") === "3AB4123"); // true
console.log(swap("-$,.") === "-$,."); // true