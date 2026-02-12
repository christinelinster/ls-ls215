/*
## PROBLEM: Now I Know My ABCs
- Input: word string
- Output: boolean (true / false)

- Rules:
  - how the letter blocks work:
    - word can only include one of the letters from the letter block pair
      ==> e.g. B:O X:K, you can only use B or O and X or K
    - letter blocks can only be used once; each letter can only appear once
    - can use either side of the letter block pair
  - case insensitive

  Letter Blocks:
  B:O   X:K   D:Q   C:P   N:A
  G:T   R:E   F:S   J:W   H:U
  V:I   L:Y   Z:M

  ## EXAMPLES  & TEST CASES

  console.log(isBlockWord('BREW') === false)
  console.log(isBlockWord('NEST') === true)
  console.log(isBlockWord('ZOOM') === false)
  console.log(isBlockWord('HOUSE') === false)
  console.log(isBlockWord('MOUSE') === true)
  console.log(isBlockWord('') === true) ??


  ## DATA STRUCTURES
  - dictionary / object: store key value pairs?
  - set to track if letter already appeared?
  - array of pairs ?
  - dictionary where the key is the letter and value is the pair?
    - find the pair using the dictionary
    - if pair exists in array, remove pair from array
    - if pair doesn't exist in array, return false

  ## ALGORITHM
  1. Create object with key as each letter, and value as the pair
  2. Create empty arr to store pairs
  3. Iterate through each letter in the input string:
    - Convert letter to uppercase
    - Get the value pair using the letter as the key
    - check if the value is in the array:
      - if not, add it
      - if it is, return false
  4. Return true since all the values are unique
*/

function isBlockWord(string) {
  const PAIRS = {
    'B': 'BO', 'O': 'BO',
    'X': 'XK', 'K': 'XK',
    'D': 'DQ', 'Q': 'DQ',
    'C': 'CP', 'P': 'CP',
    'N': 'NA', 'A': 'NA',
    'G': 'GT', 'T': 'GT',
    'R': 'RE', 'E': 'RE',
    'F': 'FS', 'S': 'FS',
    'J': 'JW', 'W': 'JW',
    'H': 'HU', 'U': 'HU',
    'V': 'VI', 'I': 'VI',
    'L': 'LY', 'Y': 'LY',
    'Z': 'ZM', 'M': 'ZM',
  }

  let currPairs = []
  for (let letter of string) {
    let letterPair = PAIRS[letter.toUpperCase()]
    if (currPairs.includes(letterPair)) return false;
    currPairs.push(letterPair)
  }
  return true
}

  console.log(isBlockWord('BREW') === false)
  console.log(isBlockWord('NEST') === true)
  console.log(isBlockWord('ZOOM') === false)
  console.log(isBlockWord('HOUSE') === false)
  console.log(isBlockWord('MOUSE') === true)
  console.log(isBlockWord('') === true)