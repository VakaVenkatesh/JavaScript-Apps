//Arithmetic operators
let a = 10;
let b = 20;
console.log("a + b = " + (a + b)); // Addition
console.log("a - b = " + (a - b)); // Subtraction
console.log("a * b = " + a * b); // Multiplication
console.log("a / b = " + a / b); // Division
console.log("a % b = " + (a % b)); // Modulus
console.log("a ** 2 = " + a ** 2); // Exponentiation
//Increment and Decrement
console.log("++a = " + ++a); // Pre-increment
console.log("b-- = " + b--); // Post-decrement
console.log("b after b-- = " + b); // Value of b after post-decrement

//TRICKY
console.log("a + b + 'hi' : " + (a + b + "hi"));
console.log("'hi' + a + b : " + ("hi" + a + b));
console.log("20" - "10");
console.log("20" * "10");
console.log("20" / "10");
console.log("20" / 10);
console.log("30" / "hi"); // NaN

//Comparison operators
let c = 20; //literal syntax
console.log("b == c : " + (b == c)); // Equal to
console.log("b === c : " + (b === c)); // Strict equal to

let d = new Number(20); //object syntax
console.log("b == d : " + (b == d)); // Equal to
console.log("b === d : " + (b === d)); // Strict equal to

let e = "30" - "10";
console.log("e : " + e);
console.log("b == e : " + (b == e)); //true
console.log("b === e : " + (b === e)); //true
