function triangle(s1, s2, s3) {
  [s1, s2, s3] = [s1, s2, s3].sort((a, b) => a - b)
  if ([s1, s2, s3].some(side => side <= 0)) return 'invalid';

  if (s1 + s2 <= s3) return 'invalid';

  if (s1 === s2 && s2 === s3) {
    return 'equilateral'
  } else if (s1 === s2 || s2 === s3 || s1 === s3) {
    return 'isosceles'
  }
  return 'scalene'
}

console.log(triangle(3, 3, 3))
console.log(triangle(3, 3, 1.5))
console.log(triangle(3, 4, 5))
console.log(triangle(0, 3, 3))
console.log(triangle(3, 1, 1))