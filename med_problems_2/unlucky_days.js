function fridayThe13ths(year) {
  let date;
  let thirteens = []

  for (let month = 1; month < 13; month += 1){
     date = new Date(`${month}-13-${year}`)
    thirteens.push(date);
  }

  let result = thirteens.reduce((count, date) => {
    if (date.getDay() === 5) {
      count += 1
    }
    return count;
  }, 0)

  return result

}

console.log(fridayThe13ths(1986))