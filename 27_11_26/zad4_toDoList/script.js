const form = document.getElementById("form");
const input = document.getElementById("item");
const list = document.getElementById("list");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  const span = document.createElement("input");
  span.value = text;
  span.readOnly = true;
  const remove = document.createElement("button");
  remove.textContent = "Remove";
  remove.addEventListener("click", () => li.remove());

  li.append(span, remove);
  list.appendChild(li);
  input.value = "";
  input.focus();
});
