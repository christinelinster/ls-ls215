/*
## PROBLEM: CLOSEST OPPONENT
- Inputs: object (opponents), int (position)
  {opponent: position,
  opponent2: position}
- Output: integer (position of closest active opponent)

- Rules:
  - if there are no opponents (empty object), return null
  - active opponents have non-null values that are positive integers
  - opponent names (keys) can be any string
  - opponents will not have the same position
  - there will always be at least one active opponent


## EXAMPLES & TEST CASES
console.log(findClosestOpponent({
  "Opponent 1" : 1,
  "Opponent 2" : 15,
  "Opponent 3" : 37
}, 10)); // 15

console.log(findClosestOpponent({
  "Opponent 1a" : 1,
  "Opponent 1b" : 5
}, 3)); // 5

console.log(findClosestOpponent({
  "Opponent 1a" : 1, "Opponent 1b" : 5,
  "Opponent 1c" : 50, "Opponent 1d" : 100, "Opponent 1e" : null
}, 150)); // 100

console.log(findClosestOpponent({
  "Tony" : 1,
  "Nina" : 15,
  "Opponent 3" : 37
}, 10)); // 15

console.log(findClosestOpponent({
  "Opponent 1" : null,
  "Opponent 2" : 15,
  "Opponent 3" : null
}, 10)); // 15

## DATA STRUCTURES
- variable to store curr closest
- array of valid opponent positions

## ALGORITHM
1. Create minDistance, closestPosition
2. Get values of all the opponents and filter for numeric values only
3. If values is empty, return null
4. Else:
  - set minDistance = | first array value - position |
  - set closestPosition = first array element
  - for each position in values:
    - if distance < minDistance:
      - update minDistance & closest Position
  - return closest position

*/

function findClosestOpponent(positions, position) {
  let distances = Object.values(positions).filter(val => val !== null)

  if (distances.length === 0) return null
  let minDistance = Math.abs(distances[0] - position);
  let minPosition = distances[0]

  distances.forEach(d => {
    let currDistance = Math.abs(d - position)
    if (currDistance < minDistance || currDistance === minDistance && d > minPosition) {
      minDistance = currDistance
      minPosition = d
    }
  })
  return minPosition;
}

console.log(findClosestOpponent({
  "Opponent 1" : 1,
  "Opponent 2" : 15,
  "Opponent 3" : 37
}, 10)); // 15

console.log(findClosestOpponent({
  "Opponent 1a" : 1,
  "Opponent 1b" : 5
}, 3)); // 5

console.log(findClosestOpponent({
  "Opponent 1a" : 1, "Opponent 1b" : 5,
  "Opponent 1c" : 50, "Opponent 1d" : 100, "Opponent 1e" : null
}, 150)); // 100

console.log(findClosestOpponent({
  "Tony" : 1,
  "Nina" : 15,
  "Opponent 3" : 37
}, 10)); // 15

console.log(findClosestOpponent({
  "Opponent 1" : null,
  "Opponent 2" : 15,
  "Opponent 3" : null
}, 10)); // 15