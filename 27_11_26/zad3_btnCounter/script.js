const value = document.getElementById("value");
let count = 0;

document.getElementById("plus").addEventListener("click", () => {
  value.textContent = ++count;
});
document.getElementById("minus").addEventListener("click", () => {
  value.textContent = --count;
});
