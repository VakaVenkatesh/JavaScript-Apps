function getEquation() {
  const equation = document.getElementById("eqn");
  return equation;
}
function add() {
  equation = getEquation();
  return equation + "+";
}
function subtract() {
  equation = getEquation();
  return equation + "-";
}
function multiply() {
  equation = getEquation();
  return equation + "*";
}
function divide() {
  equation = getEquation();
  return equation + "/";
}
function result() {
  solution = eval(getEquation().value);
  document.getElementById("result").innerText = "Result: " + solution;
}
