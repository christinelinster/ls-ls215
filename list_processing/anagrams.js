function anagram(word, list) {
  return list.filter(value => isAnagram(word, value));
}

function isAnagram(word, value) {
  if (word.length !== value.length) return false;
 let wordArr = word.split('').sort();
 let valueArr = value.split('').sort();
 return wordArr.every((letter, idx) => letter === valueArr[idx]);
}

console.log(anagram('listen', ['enlists', 'google', 'inlets', 'banana']));
console.log(anagram('listen', ['enlist', 'google', 'inlets', 'banana']));