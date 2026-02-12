/*
## PROBLEM: CAESAR CIPHER
- Input: string (leters, spaces, punctuation, other chars), integer (key - amount to shift)
- Output: string (shifted string)

- Rules:
  - cipher only works for letters (upper and lower)
  - non-letters is left as is
  - substituted letters will be in the same case
  - if key for shifting exceeds length of alphabet, wrap it back to the beginning

- Implicit Rules:
  - empty string => ''
  - will always receive 2 arguments, 1 string (can be empty), 1 number(can be 0) (amount to shift)
  - second argument will always be a integer number

## EXAMPLES & TEST CASES
// simple shift
caesarEncrypt('A', 0);       // "A"
caesarEncrypt('A', 3);       // "D"

// wrap around
caesarEncrypt('y', 5);       // "d"
caesarEncrypt('a', 47);      // "v"

// all letters
caesarEncrypt('ABCDEFGHIJKLMNOPQRSTUVWXYZ', 25);
// "ZABCDEFGHIJKLMNOPQRSTUVWXY"
caesarEncrypt('The quick brown fox jumps over the lazy dog!', 5);
// "Ymj vznhp gwtbs ktc ozrux tajw ymj qfed itl!"

// many non-letters
caesarEncrypt('There are, as you can see, many punctuations. Right?; Wrong?', 2);
// "Vjgtg ctg, cu aqw ecp ugg, ocpa rwpevwcvkqpu. Tkijv?; Ytqpi?"

// no letters
caesarEncrypt('', 2);
// ''

## DATA STRUCTURES
- string to store alphabet
- string for result

## ALGORITHM
1. If input string is empty or key === 0, return input string
2. result = '', letters = 'abc....z' [25 inidices] upperLetters = 'ABC....Z' [25 indices]
3. For each character in the input string:
  - if the character is alphabetic:
    - get the index using letters variables (if lower, use lowercase, if upper, use uppercase)
    - newIndex => add the key to the index
    - if the newIndex > 25:
      - set newIndex % 26 (length of the string) => get remainder
    - add char at the new index to the result string
  - add char to result string
4. return result
*/

function caesarEncrypt(string, key) {
  if (!string || key == 0) return string;

  const LETTERS = 'abcdefghijklmnopqrstuvwxyz';
  const alphabetic = /[a-z]/i
  let result = '';

  string.split('').forEach(char => {
    if (alphabetic.test(char)) {
      let currIdx = LETTERS.indexOf(char.toLowerCase())
      let newIdx = currIdx + key;

      if (newIdx > 25) {
        newIdx = (newIdx % 26)
      }

      let shiftedLetter = LETTERS[newIdx];
      if (char === char.toUpperCase()) {
        shiftedLetter = shiftedLetter.toUpperCase()
      }

      result += shiftedLetter

    } else {
      result += char
    }

  })

  return result;
}

// simple shift
console.log(caesarEncrypt('A', 0) === "A")
console.log(caesarEncrypt('A', 3) === "D");

// wrap around
console.log(caesarEncrypt('y', 5) === "d");
console.log(caesarEncrypt('a', 47) === "v");      //

// all letters
console.log(caesarEncrypt('ABCDEFGHIJKLMNOPQRSTUVWXYZ', 25)=== "ZABCDEFGHIJKLMNOPQRSTUVWXY");
//

console.log(caesarEncrypt('The quick brown fox jumps over the lazy dog!', 5) === "Ymj vznhp gwtbs ktc ozrux tajw ymj qfed itl!")

// many non-letters
console.log(caesarEncrypt('There are, as you can see, many punctuations. Right?; Wrong?', 2) === "Vjgtg ctg, cu aqw ecp ugg, ocpa rwpevwcvkqpu. Tkijv?; Ytqpi?");
//

// no letters
console.log(caesarEncrypt('', 2) === '');
// ''