/*
## PROBLEM : SHORT HAND NUMBERS
- Input: string of numbers with possible separators
- Output: array of complete numbers (long form, not shorthand)

- Rules:
  - possible separators: ['-', ':', '..']: represents range from beginning to end (inclusive)
    - ranges follow the same rule where ending number needs to be larger:
    - e.g. 99, 2-22 ==> 99, 102 ... 122
  - if curr number is smaller than the prev, add the smallest possible number to the front to make it bigger
    - 1, 2, 0 ==> 1, 2, 10
    - 4555, 6 ==> 4555, 4556
  - how to determine smallest possible number to add:
    - if same length and num < max: add 1 to left
    - if num length < maxnum length:
      - if right portion of maxnum that is same length as num is > num:
        - append the left portion + 1 to num
      - if right potion < num:
        - append the left portion to num
    - otherwise it is larger, so just return num
  - numbers are separated by commas, ranges are depicted by possible separators
  - sequence needs to be strictly increasing
  - assume the input will only include numbers, commas, and the possible separators but we can clean it in case its not
  - strict increasing order, no duplicates

## EXAMPLES & TEST CASES
console.log(expandedNumbers('1, 2, 3, 6, 2') === [1, 2, 3, 6, 12])
console.log(expandedNumbers('1-6, 2:22') === [1, 2, 3, 4, 5, 6, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22])
console.log(expandedNumbers('') === [])
console.log(expandedNumbers('5, 1..4, 2:4') === [5, 11, 12, 13, 14, 22, 23, 24])

## DATA STRUCTURES
- array of numbers to maintain increasing order and quickly access numbers
- variable min to store curr min
- array to store possible separators
- result array

## ALGORITHM
1. Clean the string to only include numbers, commas, and separators ['-', ':', '..']
2. numberArray: Split string by ',' to get array of ranges and numbers
  - if numberArray is empty, return []
3. Set maxNum = 0, result = []
4. For each range / num in numberArray:
  - if it is a range:
    **HELPER**
    - getRange(stringNum, maxNum) => array of numbers
    - add entire range array to result array ([...range], spread)
    - set maxNum to max(maxNum, first num in range)
  - if it is a number:
    **HELPER**
    - nextLargestNum(num, maxNum) => number
    - add number to result array
5. return result array

** HELPER **
nextLargestNumber(num, maxNum):
- if num.length > maxNum => return Number(num)
- if num.length < maxNum.length:
  - compare same size from right side:
  - if maxNum > num:
    - add left portion of maxNum + 1 to num and return
  - maxNum < num:
    - add left portion of maxNum to num and return
- if num.length === maxNum.length:
  - if num > maxNum => return num
  - if num < maxNum => add 1 to left side and return


** HELPER **
getRange(stringNum, maxNum)
- set empty array for results
- split by separator to get start and end of range
- set start = nextLargestNumber(start, maxNum)
- set end = nextLargestNumber(end, start)
- loop from start to end (inclusive):
  - add each number to array
- return array

*/

// (num, num) => number
function nextLargestNumber(num, maxNum) {
  num = Number(num);
  maxNum = Number(maxNum);

  if (num > maxNum) return num;

  let numStr = num.toString()
  let maxNumStr = maxNum.toString()
  let leftPart = maxNumStr.slice(0, -numStr.length)
  let rightPart = maxNumStr.slice(-numStr.length)
  let rightNum = Number(rightPart)

  if (num <= rightNum) {
    let newLeft = String(Number(leftPart || '0') + 1)
    return Number(newLeft + numStr)
  } else {
    return Number((leftPart || '0') + numStr)
  }
}

function getRange(numStr, maxNum) {
  let resultArr = []
  const regex = /(?:\.\.|-|:)/
  let [start, end] = numStr.split(regex)
  start = nextLargestNumber(start, maxNum)
  end = nextLargestNumber(end, start)

  for (let i = start; i <= end; i += 1) {
    resultArr.push(i)
  }
  return resultArr
}

function expandedNumbers(string) {
  const cleanRegex = /[^0-9,\-:.]/g;
  const isRange = /-|\.\.|:/
  string = string.replace(cleanRegex, '')
  if (string.trim() === '') return []

  let numberArray = string.split(',')
  let maxNum = 0;
  let result = []

  numberArray.forEach(item => {
    item = item.trim();
    if (item === '') return;

    if (isRange.test(item)) {
      let numbers = getRange(item, maxNum)
      numbers.forEach(num => result.push(num))
    } else {
      result.push(nextLargestNumber(item, maxNum))
    }

    maxNum = result[result.length - 1]
  })
  return result

}

console.log(expandedNumbers('1, 2, 3, 6, 2') === '[1, 2, 3, 6, 12]')
