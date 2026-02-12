function maxRotation(num) {
  let numStr = num.toString()
  let resultStr = ''
  let currNum = numStr
  for(let i = 0; i < numStr.length; i += 1) {
    console.log(currNum)
    let rotated = rotateString(currNum)
    resultStr += rotated[0]
    currNum = rotated.slice(1)

  }

  return Number(resultStr)
}

function rotateString(string) {
  return string.slice(1).concat(string[0])
}

console.log(maxRotation(12))


/*
currNum = entire number

rotate = rotated num using currNum from index i
get first num of rotated num and add to result
update currNum to new rotated num

*/
