function myReduce(array, func, initial) {
  let start = 0
  if (initial === undefined) {
    initial = array[0]
    start = 1
  }
  for (let i = start; i < array.length; i += 1) {
    initial = func(initial, array[i])
  }
  return initial;

}

let smallest = (result, value) => (result <= value ? result : value);
let sum = (result, value) => result + value;

console.log(myReduce([5, 12, 15, 1, 6], smallest));
console.log(myReduce([5, 12, 15, 1, 6], sum, 10));