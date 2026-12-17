const start = document.getElementById("start");
const polje = document.getElementById("polje");
const rezultat = document.getElementById("rezultat");

let stanje = "miruje";   // miruje | ceka | spreman
let timer;
let pocetak;
let najbolje = null;

function kraj(tekst) {
  stanje = "miruje";
  start.disabled = false;
  polje.style.background = "gray";
  rezultat.textContent = tekst;
}

start.addEventListener("click", () => {
  stanje = "ceka";
  start.disabled = true;                       // nema dva testa odjednom
  polje.style.background = "red";
  rezultat.textContent = "Čekaj zelenu...";

  const cekanje = 2000 + Math.random() * 3000; // 2-5 sekundi
  timer = setTimeout(() => {
    stanje = "spreman";
    polje.style.background = "green";
    pocetak = Date.now();
  }, cekanje);
});

polje.addEventListener("click", () => {
  if (stanje === "ceka") {
    clearTimeout(timer);
    kraj("Prerano!");
  } else if (stanje === "spreman") {
    const vrijeme = Date.now() - pocetak;
    if (najbolje === null || vrijeme < najbolje) najbolje = vrijeme;
    document.getElementById("najbolje").textContent = `Najbolje vrijeme: ${najbolje} ms`;
    kraj(`Tvoje vrijeme: ${vrijeme} ms`);
  }
});
