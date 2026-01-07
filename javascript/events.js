const { use } = require("react");

function showAlert() {
  alert("Button Clicked!");
}
let btn = document.getElementById("demo");
btn.addEventListener("click", showAlert);

function showMessage() {
  alert("Hello, World!");
}
let btn2 = document.getElementById("hello");
btn2.addEventListener("click", showMessage);

let header = document.getElementById("heading");
const mouseOver = () => {
  header.style.color = "blue";
};
let mouseOut = () => {
  header.style.color = "";
};
header.addEventListener("mouseover", mouseOver);
header.addEventListener("mouseout", mouseOut);

let inputField = document.getElementById("inp");
let para = document.getElementById("output");
const updateText = () => {
  let userInput = inputField.value;
  para.textContent = userInput;
};
inputField.addEventListener("input", updateText);
