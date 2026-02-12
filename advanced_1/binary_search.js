function binarySearch(arr, key) {
  let lower = 0;
  let upper = arr.length - 1;


  while (lower <= upper) {
    let middle = Math.floor((lower + upper) / 2)
    if(arr[middle] === key) {
      return middle;
    } else if (key > arr[middle]) {
      lower = middle + 1
    } else {
      upper = middle - 1
    }

  }

  return -1
}

const yellowPages = ['Apple Store', 'Bags Galore', 'Bike Store', 'Donuts R Us', 'Eat a Lot', 'Good Food', 'Pasta Place', 'Pizzeria', 'Tiki Lounge', 'Zooper'];
console.log(binarySearch(yellowPages, 'Pizzeria'));                   // 7
console.log(binarySearch(yellowPages, 'Apple Store'));
console.log(binarySearch([1, 5, 7, 11, 23, 45, 65, 89, 102], 77));
console.log(binarySearch([1, 5, 7, 11, 23, 45, 65, 89, 102], 89));
console.log(binarySearch([1, 5, 7, 11, 23, 45, 65, 89, 102], 5));
console.log(binarySearch(['Alice', 'Bonnie', 'Kim', 'Pete', 'Rachel', 'Sue', 'Tyler'], 'Peter'));  // -1
console.log(binarySearch(['Alice', 'Bonnie', 'Kim', 'Pete', 'Rachel', 'Sue', 'Tyler'], 'Tyler'));  // 6)