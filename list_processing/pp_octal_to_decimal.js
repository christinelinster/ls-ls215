function octalToDecimal(string) {
  const BASE = 8;
  let array = string.split('')
  let count = array.length - 1;
  let sum = array.reduce((acc, num) => {
    acc = acc + (num * BASE**count)
    count--;
    return acc
  }, 0)
  return sum
}

console.log(octalToDecimal('10'));