/*
## PROBLEM : SEEING STARS
- input: odd integer >= 7
- output: console.log stars

- rules:
  - n will always be ODD integer >= 7
  - stars will placed like the following:
    - leftmost, middle, and rightmost, empty spaces in between
    - leftmost + 1, middle, rightmost -1
    ...
  - middle row will always have n stars
  - after middle row, it is top half reversed
  - grid will be n x n size

## EXAMPLES & TEST CASES
star(7);
// logs
*  *  *
 * * *
  ***
*******
  ***
 * * *
*  *  *

star(9);
// logs
*   *   *
 *  *  *
  * * *
   ***
*********
   ***
  * * *
 *  *  *
*   *   *

## DATA STRUCTURES
- empty array as base to construct stars
- matrix to store each row
- left, right vars to keep track of stars

## ALGORITHM
1. baseRow = empty array with length n
2. left = 0, right = n - 1, middle = n - 1 / 2 result = []
3. Iterate n / 2 times to create top half using for loop, i as index
  - create copy of base row
  - add stars at index left, right, middle
  - join array to create string and add to tophalfarray
  - left += 1, right -= 1
4. add top half array to result array
5. add middle row to result array
6. create copy of top half, reverse, and add to result array
7. for each row in result array, log it
*/

function star(size) {
  let baseRow = Array(size).fill(' ')
  let right = size - 1
  let middle = (size - 1) / 2;
  baseRow[middle] = '*'
  let topHalf = []

  for (let left = 0; left < middle; left += 1) {
    let currRow = [...baseRow]
    currRow[left] = '*'
    currRow[right] = '*'
    right -= 1
    topHalf.push(currRow.join(''))
  }
  let result = [...topHalf, '*'.repeat(size), ...topHalf.slice().reverse()]
  result.forEach(row => console.log(row))
}

star(9)