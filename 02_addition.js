// Addition of two numbers
let a=10;
let b=20;
console.log("The sum of a and b is: " + (a + b));
// Addition(Concatenation) of two strings
let x="10";
let y="20";
console.log("The concatenation of x and y is: " + (x + y));
// Number + String
let c=10;
let d="20";
console.log("The result of adding c and d is: " + (c + d));
// String + Number
let e="10";
let f=20;
console.log("The result of adding e and f is: " + (e + f));

//Force Numeric addition

//Using(Number)
console.log(Number("10")+Number("20"));
//Using(parseInt)
console.log(parseInt("10")+parseInt("20"));
//Using + (Unary plus)
console.log(+"10"+ +"20");

// Multiple additions (left to right evaluation)
console.log(10+20+"30");    //3030
console.log("30"+10+20);    //301020

// Addition with boolean, null, and undefined
console.log(10+true);
console.log("10"+true);
console.log(10+null);
console.log("10"+null);
console.log(10+undefined);