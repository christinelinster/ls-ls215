function wordToDigit(text) {
  const NUM_WORDS = {
    'zero': 0,
    'one': 1,
    'two': 2,
    'three': 3,
    'four': 4,
    'five': 5,
    'six': 6,
    'seven': 7,
    'eight': 8,
    'nine': 9,
  }
  let keys = Object.keys(NUM_WORDS)
  keys.forEach(key => {
    let regex = new RegExp(key, 'g');
    text = text.replace(regex, NUM_WORDS[key])
  })

  return text

}

console.log(wordToDigit('Please call me at five five five one two three four. Thanks.'));