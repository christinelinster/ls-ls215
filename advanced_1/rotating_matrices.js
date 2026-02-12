function rotate90(matrix) {
  return transpose(matrix).map(row => row.reverse())
}

function transpose(matrix){
  let newMatrix = matrix[0].map((_, colIdx) => {
    return matrix.map((_, rowIdx) => matrix[rowIdx][colIdx])
  })

  return newMatrix
}


const matrix = [
  [1, 5, 8],
  [4, 7, 2],
  [3, 9, 6],
];
console.log(rotate90(matrix));

// [1, 4, 3] [3, 4, 1]
// [5, 7, 9] [9, 7, 5]
// [8, 2, 6] [6, 2, 8]
