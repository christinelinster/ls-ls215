/*
## PROBLEM: 1000 Lights
- Input: integer number (number of switches from 1-n)
- Output: array or numbers (switches that are on)

- Rules:
  - Starting from 1 to n switches
    - For each num, flip the switch every num (including itself) until the end
    - If there is a first switch, it will always be on (first pass)
  - Flip the switch if:
    - the number is wholly divisible by the curr num
  - If the switch is flipped an odd number of times, it is ON, else OFF
  - If the number is a squared number (square root is a whole number), then it will be on

- Implicit Rules:
  - Always one argument? What if there is no argument, what do I return? Assume it will always be a valid integer argument.
  - Always a number type? Will it be an integer?
  - What if no switches are on - do I return an empty array?


## EXAMPLES & TEST CASES
lightsOn(5);        // [1, 4]
lightsOn(100);      // [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
lightsOn(6);        // [1, 4]
lightsOn(10);       // [1, 4, 9]


## DATA STRUCTURES
- array to store result

## ALGORITHM
1. Create result variable => empty array
2. For each number from 1 to n (input, inclusive):
  - If the square root of the number is a whole number
    - add it to the result array
3. Return the result array.
*/

function lightsOn(switches) {
  let result = []
  for (let i = 1; i <= switches; i += 1) {
    if (Math.sqrt(i) % 1 === 0) {
      result.push(i)
    }
  }
  return result
}

console.log(lightsOn(5));        // [1, 4]
console.log(lightsOn(100));      // [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
console.log(lightsOn(6));        // [1, 4])