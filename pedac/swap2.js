/*
- 2 pointers, one checks for swaps, other checks for swap candidate
- set left to 0 and right to 1;
-  while l < r and r < length:
  - if result [l] is empty:
    - if left is letter:
      - swap if right is num
        - increase both
      - otherwise, increase right
    - if left is number:
      - swap if right is letter
        increase both
      - otherwise, increase right
    - otherwise:
      add char to result and move both index
  - if not empty:
    - increase l
    - if l === r and r < length - 1
      - increase r
- return result joined to string
*/

function swap(string) {
  if (!string) return '';
  if (!(string.match(/[0-9]/) && string.match(/[a-z]/i))) return string;

  const isLetter = char => /[a-z]/i.test(char)
  const isDigit = char => /\d/.test(char)

  let l = 0
  let r = 1
  let result = []
  result.length = string.length

  while (l < r && r < string.length) {
    let charLeft = string[l]
    let charRight = string[r]
    if (result[l] === undefined) {
      if (isLetter(charLeft) && isDigit(charRight) || isDigit(charLeft) && isLetter(charRight)) {
        result[l] = charRight
        result[r] = charLeft
        l += 1
      } else if (!(isLetter(charLeft) || isDigit(charLeft)) || r === string.length) {
        result[l] = charLeft
        l += 1
      }

      r += 1
    } else {
      l += 1
      if (l === r && r < string.length - 1) {
        r += 1
      }
    }
  }
  return result.join('')

}
// console.log(swap("1a2b3c") === "a1b2c3"); // true
console.log(swap("abcd123")); // true
// console.log(swap("12345hi") === "hi34512"); // true
// console.log(swap("12345") === "12345"); // true
// console.log(swap("hi") === "hi"); // true
// console.log(swap("") === ""); // true
// console.log(swap() === ""); // true
// console.log(swap("12-5a,c") === "ac-51,2"); // true
// console.log(swap("1:4:3:a:6:c:3") === "a:c:3:1:6:4:3"); // true
// console.log(swap("A34B123") === "3AB4123"); // true
// console.log(swap("-$,.") === "-$,."); // true