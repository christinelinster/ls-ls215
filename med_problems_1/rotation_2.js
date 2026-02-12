function rotateRightmostDigits(digits, n) {
  let digitStr = digits.toString()
  let rotatedArr = rotateArray(digitStr.slice(-n).split(''))
  return Number(digitStr.slice(0, -n).concat(rotatedArr.join('')))
}

function rotateArray(arr) {
  if (!Array.isArray(arr)) return undefined;
  if (arr.length === 0) return [];

  return arr.slice(1).concat(arr.slice(0, 1))
}

console.log(rotateRightmostDigits(735291, 5))