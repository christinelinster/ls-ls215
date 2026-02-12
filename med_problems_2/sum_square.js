function sumSquareDifference(num) {
  let squareSum = 0;
  let sumSquare = 0;
  for (let i = 1; i < num + 1; i += 1) {
    squareSum += i;
    sumSquare += i ** 2
  }

  return Math.abs(squareSum ** 2 - sumSquare)
}

console.log(sumSquareDifference(100));