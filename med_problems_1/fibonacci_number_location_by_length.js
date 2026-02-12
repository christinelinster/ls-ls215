/*
1 -> num >= 1
2 -> num >= 10
3 -> num >= 100


10 ^ (length - 1)

*/





function findFibonacciIndexByLength(length) {
let smallestNum = 10n ** (length - 1n);
let n1 = 1n;
let n2 = 1n;
let count = 2n;
let temp;

while (n2 < smallestNum) {
  temp = n2
  n2 += n1
  n1 = temp
  count += 1n
}

return count;
}

console.log(findFibonacciIndexByLength(2n) === 7n)
console.log(findFibonacciIndexByLength(3n) === 12n)
console.log(findFibonacciIndexByLength(10n) === 45n)
console.log(findFibonacciIndexByLength(16n) === 74n);
console.log(findFibonacciIndexByLength(100n) === 476n)
console.log(findFibonacciIndexByLength(1000n) === 4782n)
console.log(findFibonacciIndexByLength(10000n) === 47847n)