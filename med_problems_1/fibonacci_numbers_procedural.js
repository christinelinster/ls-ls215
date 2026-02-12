function fibonacci(n) {
  if (n <= 2) return 1;
  let n1 = 1;
  let n2 = 1;
  let fibonacci;

  for (let i = 2; i < n; i +=1) {
    fibonacci = n1 + n2;
    n1 = n2;
    n2 = fibonacci
  }

  return fibonacci
}

console.log(fibonacci(75));