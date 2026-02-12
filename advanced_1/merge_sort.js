function mergeSort(arr) {
  if (arr.length <= 1) {
   return arr;
  }

  let middle = Math.floor(arr.length / 2 );
  let firstHalf = mergeSort(arr.slice(0, middle));
  let secondHalf = mergeSort(arr.slice(middle));
  return merge(firstHalf, secondHalf)
}

function merge(arr1, arr2) {
  let result = [];

  let p1 = 0;
  let p2 = 0;

  while (p1 < arr1.length && p2 < arr2.length) {
    let val1 = arr1[p1]
    let val2 = arr2[p2]

    if (val1 < val2) {
      result.push(val1)
      p1 += 1
    } else {
      result.push(val2)
      p2 += 1
    }
  }

  if (p1 < arr1.length) {
    result = result.concat(arr1.slice(p1))
  }

  if (p2 < arr2.length) {
    result = result.concat(arr2.slice(p2))
  }

  return result

}

console.log(mergeSort([9, 5, 7, 1]))