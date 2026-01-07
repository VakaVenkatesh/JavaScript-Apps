//Ways to create an array in JavaScript

let productNames = ["realme", "vivo", "samsung", "iphone", "oneplus"]; //1. Literal syntax
let productPrices = new Array(15000, 20000, 55000, 70000, 50000, 69000); //2. Object syntax

//To get a array value
console.log(productNames[2]); //samsung
console.log(productPrices[2]); //55000

//To get all values of an array
for (let name of productNames) {
  console.log(name);
}
//Using forEach method
productNames.forEach((name) => {
  console.log(name);
});
let prices = productPrices.forEach((price) => {
  console.log(price);
});

//To add elements to an array
productNames.push("nokia"); //adds at the end
productNames.unshift("motorola"); //adds at the beginning
productNames.splice(3, 0, "infinix", "poco"); //adds 2 elements at index 3
console.log(productNames);

//To remove elements from an array
productNames.pop(); //removes from the end
productNames.shift(); //removes from the beginning
productNames.splice(2, 2); //removes 2 elements from index 2
console.log(productNames);

delete productPrices[5]; //removes element at index 5, but the index remains
console.log(productPrices);
productPrices[5] = 69000; //adding the value again

//Portion of an array
console.log(productNames.slice(2, 4)); //from index 2 to 3
console.log(productNames.slice(-4, -2)); //from index 1 to 2 from the end
console.log(productNames.slice(3)); //from index 3 to end

//To search an element in an array
console.log(productNames.indexOf("iphone")); //3
productNames.push("iphone");
console.log(productNames.lastIndexOf("iphone")); //5
productNames.pop(); //removing the last iphone added

console.log(productNames.includes("oneplus")); //true
console.log(productNames.find((name) => name === "vivo")); //vivo

//To sort an array
console.log(productNames.sort()); //sorts in ascending order
//To reverse an array
console.log(productNames.reverse());

//To concatenate arrays
let newProducts = ["lg", "redmi"];
console.log(productNames.concat(newProducts));

// --- Array advanced methods - ES6 ---

//reduce method
let sumPrices = productPrices.reduce((total, price) => {
  return total + price;
});
console.log(sumPrices);
//map method
let discountedPrices = productPrices.map((price) => {
  return price - 5000; // 5000/- discount
});
console.log(discountedPrices);
//filter method
let expensiveProducts = productPrices.filter((price) => {
  return price > 50000; //products with price greater than 50000/-
});
console.log(expensiveProducts);

//spread operator
let allProducts = [...productNames, ...newProducts];
console.log(allProducts);
