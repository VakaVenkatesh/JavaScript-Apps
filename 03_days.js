const day = 1;
const month = 30 * day;
const year = 365 * day;

let numberOfDays = 1000;
let years = Math.floor(numberOfDays / year);
numberOfDays = numberOfDays % year;
let months = Math.floor(numberOfDays / month);
numberOfDays = numberOfDays % month;
let days = Math.floor(numberOfDays / day);
console.log("Years: " + years + ", Months: " + months + ", Days: " + days);
