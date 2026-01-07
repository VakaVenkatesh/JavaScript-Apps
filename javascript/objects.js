const movie = {
  title: "Salaar",
  director: "Prasanth Neel",
  production: "Hombale Films",
  hero: "Prabhas",
  releaseYear: 2023,
  rating: 9.5,
};

console.log(movie.director); //Prasanth Neel
console.log(movie["production"]); //Hombale Films
//Adding new property
movie.language = "Telugu";
//Modifying existing property
movie.rating = 9.7;
console.log(movie);

//for in loop
for (let key in movie) {
  console.log(key);
}
for (let key in movie) {
  console.log(key + ": " + movie[key]);
}

//ADVANCED methods

//Object.keys() - to get all keys of an object
Object.keys(movie).forEach((key) => {
  console.log(key);
});
//Object.values() - to get all values of an object
Object.values(movie).forEach((value) => {
  console.log(value);
});
//Object.entries() - to get key-value pairs as arrays
Object.entries(movie).forEach((entry) => {
  console.log(entry[0] + ": " + entry[1]);
});

for (let [key, value] of Object.entries(movie)) {
  console.log(key + ": " + value);
}

//NESTED objects
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};

let fordModels = myObj.cars[0].models;
console.log(fordModels);

//Cart items object
const cartItems = {
  products: [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Drone", price: 10000 },
  ],
  shippingAddress: {
    street: "123 Main St",
    city: "Guntur",
    pincode: "522020",
  },
  userInfo: {
    id: 101,
    name: "Puli",
  },
};

console.log(cartItems.userInfo.name); //Puli
