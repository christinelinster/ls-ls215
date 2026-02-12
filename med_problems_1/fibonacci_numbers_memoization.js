function fibonacci(n) {
  if (n <= 2) return 1;
  let memo = {};
  if (memo[n]){
    return memo[n]
  } else {
    memo[n] = fibonacci(n - 2) + fibonacci (n - 1);
    return memo[n];
  }

}

console.log(fibonacci(1));       // 1
console.log(fibonacci(2));       // 1
console.log(fibonacci(3));       // 2
console.log(fibonacci(4));       // 3
console.log(fibonacci(5));       // 5
console.log(fibonacci(12));      // 144
console.log(fibonacci(20));      // 6765