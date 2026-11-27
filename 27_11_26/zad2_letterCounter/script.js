const input = document.getElementById("text");
const count = document.getElementById("count");

function update() {
  // samo znakove broji, ne i space
  count.textContent = input.value.replace(/\s/g, "").length;
}
input.addEventListener("input", update);
update();
