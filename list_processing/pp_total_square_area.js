function totalArea(array) {
  return array.reduce((acc, value) => acc + (value[0] * value[1]), 0)
}

function totalSquareArea(array) {
  let area = array
            .filter(value => value[0] === value[1])
            .map(value => value[0] * value[1])
  return area.reduce((acc, value) => acc + value)
}

let rectangles = [[3, 4], [6, 6], [1, 8], [9, 9], [2, 2]];

console.log(totalSquareArea(rectangles));