/*
## PROBLEM: VIGENERE CIPHER
- input: text string of any characters AND shift key (word where each letter is a shift value)
- output: ciphertext string of shifted characters

- rules:
  - each alphabetic char in the text string is shifted x times
    - the key for the shift depends on the position of the character of the given keyword
    - starting from the first character of the keyword:
      - we shift each letter in the string by the keyword value
      - then we move onto the next character in the keyword and next letter in the string
      - if we reach the end of the keyword, the next value shift is the start of the keyword
  - the shift value of each character in the keyword is its position in the alphabet (0 - 25)
    - a-z or A-Z both correspond to the positions  0 - 25
  - non-alphabetic characters are returned as is
  - the returned string should have the same pattern (same spaces and punctuations) positions, with just the letters shifted
  - keep the same case

- Implicit Rules:
  - assume keyword will only ever contain letters
  - if the keyword is empty => return string as is


## EXAMPLES & TEST CASES
console.log(vigenereCipher('Pineapples don't go on pizzas!', 'meat') === 'Bmnxmtpeqw dhz'x gh ar pbldal!')

## DATA STRUCTURES
- Object to store character as key and shift value as value
- array to store the shift values
- string to store the alphabet

## ALGORITHM
1. if keyword is undefined or '' => return string;
2. setup:
  - create alphabet string for retrieving index positions
  - empty array to store shift value for each char in the keyword
  - empty result string
3. store shift value in array:
  - map each char in keyword
  - get shift value and store in array
4. set currIdx (use to iterate through shift val) = 0
5. for each letter in the string:
  - if the letter is not alphabetical, add it to the result string
  - else:
    - get letter position
    - set newIdx = (shift value + letter position) % 26
    - make sure to match case
    - add shifted letter to result
    - update currIdx by + 1; make sure currIdx is within bounds using % length
6. return result
*/

function vigenereCipher(string, keyword) {
  if (string === '') return '';
  if (!keyword) return string;
  const ALPHABET = 'abcdefghijklmnopqrstuvwxyz';
  const nonLetters = /[^a-z]/i;

  let shiftValues = keyword.split('').map(char => ALPHABET.indexOf(char.toLowerCase()));
  let result = '';
  let currIdx = 0;

  string.split('').forEach(char => {
    if (!ALPHABET.includes(char.toLowerCase())) {
      result += char;
    } else {
      let charPosition = ALPHABET.indexOf(char.toLowerCase());
      let newIdx = (shiftValues[currIdx] + charPosition) % ALPHABET.length;
      let cipherChar = char === char.toUpperCase() ? ALPHABET[newIdx].toUpperCase() : ALPHABET[newIdx];

      result += cipherChar;
      currIdx = (currIdx + 1) % shiftValues.length;
    }
  })

  return result;
}

console.log(vigenereCipher('Pineapples don\'t go on pizzas!', 'meat') === 'Bmnxmtpeqw dhz\'x gh ar pbldal!')