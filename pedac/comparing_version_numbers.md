# Comparing Version Numbers
- function that takes any two version numbers and compares them
- return 1, -1, or 0 if v1 is greater, less than, or equal to v2
- if either version number is invalid, return null

## Problem
- Input: two version numbers in string representation, version 1 and version 2
- Outputs: one of the integers 1, 0, and -1; or null for invalid inputs
- Rules:
  - if any inputs contain invalid characters, return null
    - any characters other than digits and . are considered invalid
    - version number that begins or ends with a period, or has more than one period in a row
  - compare the two input versions:
    - if version 1 > version 2 => 1
    - if version 1 < version 2 => -1
    - if version 1 === version 2 => 0
  - the rules to compare two version numbers:
    - each version number is separated into sections denoted by the .
    - compare the same sections for both inputs, moving to the right
    - if same section of v1 > v2 => 1
    - if same section of v2 > v1 => -1
    - if same section is equal => continue
    - if we reach the end of both versions then it is equal
  - what does equal mean
    - additional trailing zeros does not change the version number; e.g. 1 = 1.0;
    - if one version is longer than the other, extend the shorter one by assuming 0's
    - 1.4 compared to 1.6.4.9 is comparing 1.4.0.0 to 1.6.4.9

- Assumptions:
  - consecutive 0's are just 0
  - a leading 0 in front of a non-0 integer is just the integer; 05 === 5


## Test Cases
console.log(compareVersions('0.15.1', '0.13.2') === 1)
console.log(compareVersions('01.15.1', '0.13.2') === 1)
console.log(compareVersions('5.15.1', '0.13.2') === 1)
console.log(compareVersions('01.15.1', '13.2') === -1)
console.log(compareVersions('1.15.1', '1.15') === 1)
console.log(compareVersions('1.15.0', '1.15') === 0)
console.log(compareVersions('1', '13.2') === -1)
console.log(compareVersions('1.0', '1') === 0)
console.log(compareVersions('1.0.0.0', '1.0') === 0)
console.log(compareVersions('1.0.0.0', '1') === 0)
console.log(compareVersions('0.0.0.0', '0') === 0)
console.log(compareVersions('0.5a.1, '0') === null)
console.log(compareVersions('0.e.1, '0') === null)
console.log(compareVersions('0.e.1, '4.null.0') === null)

## Data Structures
- Split each number by '.'
- Array to store each section of the version
- Loop through longer array, comparing each section
- If the shorter array doesn't have any more values, assume 0
- Return -1, 1, 0 or null once you can determine the return value

## Algorithm
1. Check if valid string: validString(version) => true / false
  - if false, return null
2. Split the string by '.' into array, storing in two separate variables (v1, v2)
3. Loop through the indices of the longer array:
  - if element at idx of either array is undefined, set it to 0
  - remove leading zeros (parseInt, 10)
  - if v1 element > v2 element => 1
  - if v2 element > v1 element => -1
4. At the end of the loop, means everytthing matches => 0

