// let weight = 75;
// let height = 5.9;
// let age = 25;

let weight = Number(process.argv[2]);
let height = Number(process.argv[3]);
let age = Number(process.argv[4]);

//LADDER IF example
if (weight > 60 && weight < 120) {
  console.log("Weight is valid");
} else {
  console.log("Weight is invalid");
}

if (height > 4.5 && height < 7) {
  console.log("Height is valid");
} else {
  console.log("Height is invalid");
}

if (age > 20 && age < 60) {
  console.log("Age is valid");
} else {
  console.log("Age is invalid");
}

//NESTED IF example
if (weight > 60 && weight < 120) {
  if (height > 4.5 && height < 7) {
    if (age > 20 && age < 60) {
      console.log("All inputs are valid");
    } else {
      console.log("Age is invalid");
    }
  } else {
    console.log("Height is invalid");
  }
} else {
  console.log("Weight is invalid");
}
