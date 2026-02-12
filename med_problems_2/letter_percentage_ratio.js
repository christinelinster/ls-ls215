/*
## PROBLEM: LETTER PERCENTAGE RATIO
- input: string
- output: object
  - % char lowercase
  - % char uppercase
  - % char neither
*/


function letterPercentages(string) {
  let length = string.length

  return {
 lowercase : ((string.match(/[a-z]/g) || []).length / length * 100).toFixed(2),
  uppercase :((string.match(/[A-Z]/g) || []).length / length * 100).toFixed(2),
  neither : ((string.match(/[^a-z]/ig) || []).length / length * 100).toFixed(2)
  }

}

console.log(letterPercentages('abCdef 123'))