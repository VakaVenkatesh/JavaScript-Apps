//request data gatheing logic
let button = document.getElementById("demo");
let clickResult = document.getElementById("sample");
let triggerResult = document.getElementById("simple");

//business logic
let clickCount = 0;
let triggerCount = 0;
function debounce(func, delay) {
  let timer;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func();
    }, delay);
  };
}
const debounceResult = debounce(() => {
  triggerCount++;
  triggerResult.innerHTML = `Triggered count: ${triggerCount}`;
}, 1000);
button.addEventListener("click", () => {
  clickCount++;
  clickResult.innerHTML = `User Entry: ${clickCount}`;
});

triggerResult.addEventListener(
  "mouseover",
  debounce(function () {
    triggerCount++;
    triggerResult.innerHTML = `Triggered count: ${triggerCount}`;
  }, 1000)
);
