//for loop
for (let i = 1; i < 11; i++) {
  console.log(i);
}
//while loop
let j = 1;
while (j <= 10) {
  console.log(j);
  j++;
}
//do-while loop
let k = 1;
do {
  console.log(k);
  k++;
} while (k <= 10);

//NEW LOOPS IN ES6 -These loops are used to retrieve data from iterables
//for...of loop
const productNames = ["realme", "iphone", "samsung", "vivo"];
for (let product of productNames) {
  console.log(product);
}
//for...in loop
for (let product in productNames) {
  console.log(productNames[product]);
}

const productDetails = {
  name: "realme",
  model: "realme c55",
  price: 15000,
};
for (let detail in productDetails) {
  console.log(detail + ": " + productDetails[detail]);
}

for (let detail of Object.keys(productDetails)) {
  console.log(detail + ": " + productDetails[detail]);
}

const collegeName = "Vignan";
for (let char of collegeName) {
  console.log(char);
}
for (let index in collegeName) {
  console.log(collegeName[index]);
}
