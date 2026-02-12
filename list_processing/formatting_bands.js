let bands = [
  { name: 'sunset rubdown', country: 'UK', active: false },
  { name: 'women', country: 'Germany', active: false },
  { name: 'a silver mt. zion', country: 'Spain', active: true },
];

function processBands(data) {
  let fixedCountry = data.map(band => {
    band.country = 'Canada'
    band.name = fixName(band.name)
    return band
  })
  return fixedCountry;
}

function fixName(name) {
  let words = name.split(' ');
  words.forEach((word, idx) => {
    word = removeDots(word);
    words[idx] = word[0].toUpperCase() + word.slice(1)
  })
  return words.join(' ')
}

function removeDots(word) {
  let letters = word.split('');
  return letters.filter(letter => letter !== '.').join('')
}

console.log(processBands(bands));

// should return:
[
  { name: 'Sunset Rubdown', country: 'Canada', active: false },
  { name: 'Women', country: 'Canada', active: false },
  { name: 'A Silver Mt Zion', country: 'Canada', active: true },
]