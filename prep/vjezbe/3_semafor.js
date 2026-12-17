// Sekvenca = polje koraka
const koraci = [
  { crveno: true,  zuto: false, zeleno: false, trajanje: 3000, poruka: "STOJ" },
  { crveno: true,  zuto: true,  zeleno: false, trajanje: 1000, poruka: "PRIPREMI SE" },
  { crveno: false, zuto: false, zeleno: true,  trajanje: 3000, poruka: "KRENI" },
  { crveno: false, zuto: true,  zeleno: false, trajanje: 1000, poruka: "STANI AKO MOŽEŠ" }
];
let trenutni = 0;
let timer = null;

function upali(korak) {
  document.getElementById("crveno").style.background = korak.crveno ? "red" : "#444";
  document.getElementById("zuto").style.background = korak.zuto ? "yellow" : "#444";
  document.getElementById("zeleno").style.background = korak.zeleno ? "green" : "#444";
  document.getElementById("poruka").textContent = korak.poruka;
}

function pokreni() {
  const korak = koraci[trenutni];
  upali(korak);
  trenutni = (trenutni + 1) % koraci.length;   // vraća se na 0
  timer = setTimeout(pokreni, korak.trajanje); // bez zagrada!
}

document.getElementById("start").addEventListener("click", () => {
  if (timer !== null) return;                  // ne pokreći dvaput
  pokreni();
});

document.getElementById("stop").addEventListener("click", () => {
  clearTimeout(timer);
  timer = null;
  trenutni = 0;
  upali({ poruka: "Semafor je ugašen" });
});
