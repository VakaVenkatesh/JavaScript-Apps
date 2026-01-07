var age = 38;
console.log(typeof age); // "number"

var phoneNumber = 1234567890;
console.log(typeof phoneNumber); // "number"

var average = 45.5;
console.log(typeof average); // "number"

var playerName = "Rohit Sharma";
console.log(typeof playerName); // "string"

var isBatsman = true;
console.log(typeof isBatsman); // "boolean"

var captain = null;
console.log(typeof captain); // "object"

var score;
console.log(typeof score); // "undefined"

var scores = [0, 75, 108, 26, 65, 73];
console.log(typeof scores); // "object"

var player = {
  name: "Virat Kohli",
  age: 37,
  isCaptain: false,
  average: 51.3,
};
console.log(typeof player); // "object"

// ADVANCED DATATYPES

var bcciTurnOver = BigInt("90000000000000000000");
console.log(typeof bcciTurnOver); // "bigint"

var teamName = Symbol("India");
console.log(typeof teamName); // "symbol"
var anotherTeamName = Symbol("India");
console.log(typeof anotherTeamName); // "symbol"

console.log(teamName === anotherTeamName); // false
