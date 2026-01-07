//ESX keywords: var, let, const
var productName = "realme";
let description = "Awesome product";
const price = 29999.99;

//DRAWBACKS of var

//1.Redeclaration changes the value
var productName = "iPhone";
console.log(productName);

//2: Function scope
for (var i = 1; i <= 10; i++) {
  console.log("inner i value: " + i);
}
console.log("outer i value: " + i); // i is accessible outside the loop here

//SOLUTION: let and const
for (let j = 1; j <= 10; j++) {
  console.log("inner j value: " + j);
}
// console.log("outer j value: " + j); // ReferenceError: j is not defined
