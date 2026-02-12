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

console.log(merge([1, 5, 9], [2, 6, 8]));