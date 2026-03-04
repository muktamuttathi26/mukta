function checkEvenOdd(num) {
  if (num % 2 === 0) {
    console.log("Even");
  } else {
    console.log("Odd");
  }
}

let number = parseInt(prompt("Enter a number:"));
checkEvenOdd(number);

