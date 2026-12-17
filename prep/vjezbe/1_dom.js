// DOHVAĆANJE elemenata
const naslov = document.getElementById("naslov");        // po id-u
const odlomci = document.querySelectorAll(".tekst");     // svi s klasom
const unos = document.querySelector("#unos");            // CSS selektor
const lista = document.getElementById("lista");
let brojac = 0;

// Promjena TEKSTA
document.getElementById("btnTekst").addEventListener("click", function () {
  naslov.textContent = unos.value || "Novi naslov";      // .value čita input
});

// Promjena BOJE
document.getElementById("btnBoja").addEventListener("click", () => {
  const boje = ["red", "green", "blue", "orange"];
  const boja = boje[Math.floor(Math.random() * boje.length)];
  naslov.style.color = boja;
  odlomci.forEach(p => p.style.backgroundColor = "light" + (boja === "orange" ? "yellow" : "gray"));
});

// Promjena KLASE
document.getElementById("btnOkvir").addEventListener("click", () => {
  naslov.classList.toggle("istaknuto");                  // i .add() / .remove()
});

// Stvaranje novog elementa
document.getElementById("btnDodaj").addEventListener("click", () => {
  brojac++;
  const li = document.createElement("li");
  li.textContent = `Stavka ${brojac} (klikni za brisanje)`;
  li.addEventListener("click", () => li.remove());
  lista.appendChild(li);
});
