/*
## PROBLEM: DIAMONDS
- Input: odd integer
- Output: console log diamond

- Rules:
  - Input will always be a odd integer
  - n * n grid where N is the input
  - building the diamond:
    - the middle row will be n stars
    - the upper half stars with 1 star in the middle
    - each successive row adds 1 star on each side
    - the lower half is the upper half inverted (first row becomes last row)
    - the empty spaces are ' '

## EXAMPLES & TEST CASES
diamond(1);
// logs
*

diamond(3);
// logs
 *
***
 *

diamond(9);
// logs
    *
   ***
  *****
 *******
*********
 *******
  *****
   ***
    *

## DATA STRUCTURES
- Array or strings
- array to store upper half / lower half
- final array

## ALGORITHM
1. Get starting spaces and stars
  - space: n-1
  - stars: 1
2. while stars < input n, construct the string:
    - ' ' repeated space/2 times + stars repeated stars times + ' ' repeated space/2 times
    - add the string to upperArray
    - space -= 2, stars += 2
3. Create result array:
  - add each string from upperHalf (...spread)
  - add string for middle (star repeated n times)
  - reverse upperHalf array, add each string into array (reverse & ...spread)
4. for each string in the array, log it.
*/

function diamond(n) {
  let space = n-1;
  let stars = 1
  let upperHalf = [];

  while (stars < n) {
    let row = ' '.repeat(space/2).concat(hollowStars(stars)).concat(' '.repeat(space/2))
    upperHalf.push(row)

    space -= 2
    stars += 2
  }

  let result = [...upperHalf, hollowStars(n), ...upperHalf.slice().reverse()]
  result.forEach(row => console.log(row))
}

diamond(33)

function hollowStars(stars) {
  if (stars < 3) return '*'.repeat(stars);
  let spaces = stars - 2
  return '*'.concat(' '.repeat(spaces)).concat('*')
}