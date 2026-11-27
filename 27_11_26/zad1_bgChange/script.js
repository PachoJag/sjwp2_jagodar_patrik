//moze i samo da se mijenjaju klase sa definiranim bojama

const btn = document.getElementById("btn");
const colors = ["salmon", "cyan"];
let current = 0;

btn.addEventListener("click", () => {
  let next;
  do
  {
    next = Math.floor(Math.random() * colors.length);
  }while (next === current);
  current = next;
  document.body.style.backgroundColor = colors[current];
});
