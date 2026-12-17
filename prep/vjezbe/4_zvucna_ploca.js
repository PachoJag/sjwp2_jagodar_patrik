// Tipke su ključevi, zvukovi su vrijednosti
const zvukovi = {
  a: "zvukovi/bubanj.wav",
  s: "zvukovi/zvono.wav",
  d: "zvukovi/pljesak.wav",
  f: "zvukovi/efekt.wav"
};
const poruka = document.getElementById("poruka");

function sviraj(tipka) {
  if (!zvukovi[tipka]) {
    poruka.textContent = "Nema zvuka za tu tipku";
    return;
  }
  new Audio(zvukovi[tipka]).play();
  poruka.textContent = "Pritisnuta tipka: " + tipka.toUpperCase();

  const gumb = document.querySelector(`button[data-tipka="${tipka}"]`);
  gumb.classList.add("aktivan");
  setTimeout(() => gumb.classList.remove("aktivan"), 150);
}

document.querySelectorAll("button").forEach(gumb => {
  gumb.addEventListener("click", () => sviraj(gumb.dataset.tipka));
});

document.addEventListener("keydown", event => sviraj(event.key.toLowerCase()));
