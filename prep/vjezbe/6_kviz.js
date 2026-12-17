// Polje objekata; "tocan" je indeks točnog odgovora
const pitanja = [
  { tekst: "Glavni grad Hrvatske?", odgovori: ["Split", "Zagreb", "Rijeka"], tocan: 1 },
  { tekst: "Koliko je 7 * 8?", odgovori: ["56", "54", "64"], tocan: 0 },
  { tekst: "Što znači DOM?", odgovori: ["Data Object Mode", "Digital Output Module", "Document Object Model"], tocan: 2 },
  { tekst: "Koja metoda odgađa izvršavanje?", odgovori: ["setTimeout()", "wait()", "pause()"], tocan: 0 },
  { tekst: "Kojom se ključnom riječi deklarira konstanta?", odgovori: ["var", "const", "let"], tocan: 1 }
];

const elPitanje = document.getElementById("pitanje");
const elOdgovori = document.getElementById("odgovori");
const elPoruka = document.getElementById("poruka");
const elVrijeme = document.getElementById("vrijeme");
const nova = document.getElementById("nova");

let indeks, bodovi, sekunde, odbrojavanje;

function novaIgra() {
  indeks = 0;
  bodovi = 0;
  nova.hidden = true;
  prikaziPitanje();
}

function prikaziPitanje() {
  const p = pitanja[indeks];
  elPitanje.textContent = `${indeks + 1}. ${p.tekst}`;
  elPoruka.textContent = "";
  elOdgovori.innerHTML = "";

  p.odgovori.forEach((odgovor, i) => {
    const gumb = document.createElement("button");
    gumb.textContent = odgovor;
    gumb.addEventListener("click", () => provjeri(i));   // callback
    elOdgovori.appendChild(gumb);
  });

  // ograničenje od 10 sekundi
  sekunde = 10;
  elVrijeme.textContent = `Preostalo: ${sekunde} s`;
  odbrojavanje = setInterval(() => {
    sekunde--;
    elVrijeme.textContent = `Preostalo: ${sekunde} s`;
    if (sekunde === 0) provjeri(-1);                     // -1 = nema odgovora
  }, 1000);
}

function provjeri(odabrani) {
  clearInterval(odbrojavanje);
  elOdgovori.querySelectorAll("button").forEach(g => g.disabled = true);

  if (odabrani === pitanja[indeks].tocan) {
    bodovi++;
    elPoruka.textContent = "Točno!";
  } else {
    elPoruka.textContent = odabrani === -1 ? "Vrijeme je isteklo!" : "Netočno!";
  }

  setTimeout(() => {
    indeks++;
    if (indeks < pitanja.length) prikaziPitanje();
    else zavrsi();
  }, 2000);
}

function zavrsi() {
  elPitanje.textContent = "Kraj kviza";
  elOdgovori.innerHTML = "";
  elVrijeme.textContent = "";
  elPoruka.textContent = `Točnih odgovora: ${bodovi} / ${pitanja.length}`;
  nova.hidden = false;
}

nova.addEventListener("click", novaIgra);
novaIgra();
