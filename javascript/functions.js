function showMessage() {
  console.log("Hello, World!");
}
showMessage();

//function with parameters
function addNumbers(a, b) {
  console.log(a + b);
}
addNumbers(5, 10); //arguments 5 and 10 are passed to parameters a and b

//function with return value
function multiplyNumbers(a, b) {
  return a * b;
}
console.log(multiplyNumbers(5, 10)); //the return value can be logged directly
var result = multiplyNumbers(7, 3); //can be stored in a variable and used later
console.log(result);

//ARROW FUNCTIONS IN ES6
//basic arrow function
const arrow = () => {
  console.log("Hello from Arrow Function!");
};
arrow();

//arrow function with parameters
const subtractNumbers = (a, b) => {
  console.log(a - b);
};
subtractNumbers(10, 5);

//arrow function with RETURN value
const divideNumbers = (a, b) => a / b; //implicit return
var result = divideNumbers(20, 4);
console.log(result);

const squareNumber = (a) => {
  return a * a;
}; //explicit return
var result = squareNumber(5);
console.log(result);

//arrow function with multiple parameters
const printNumbers = (a, b) => {
  console.log(a);
  console.log(b);
};
printNumbers(3, 7);

//Rest parameters
const printMultiNumbers = (a, b, ...c) => {
  console.log(a);
  console.log(b);
  console.log(c);
};
printMultiNumbers(1, 2, 3, 4, 5, 6, 7);

//Default parameters
const sumNumbers = (a, b = 0) => {
  console.log(a + b);
};
sumNumbers(5); //b takes default value 0
sumNumbers(5, 10); //b takes value 10
