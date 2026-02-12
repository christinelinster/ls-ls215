function triangle(d1, d2, d3) {
  let angles = [d1, d2, d3]
  if (angles.some(angle => angle <= 0) || (d1 + d2 + d3) !== 180) return 'invalid';
  if (angles.every(angle => angle < 90)) {
    return 'acute'
  } else if (angles.some(angle => angle> 90)) {
    return 'obtuse'
  }

  return 'right'
}

console.log(triangle(60, 70, 50))
console.log(triangle(30, 90, 60))
console.log(triangle(120, 50, 10))
console.log(triangle(0, 90, 90))
console.log(triangle(50, 50, 50))