const lampa = {
  // svojstva
  ime: "Stolna lampa",
  upaljena: false,
  boje: ["yellow", "orange", "lightblue"],
  indeks: 0,
  brojKlikova: 0,

  // metode (this = ovaj objekt)
  prekidac() {
    this.upaljena = !this.upaljena;
    this.brojKlikova++;
    this.prikazi();
  },
  promijeniBoju() {
    this.indeks = (this.indeks + 1) % this.boje.length;
    this.prikazi();
  },
  prikazi() {
    document.getElementById("ime").textContent = this.ime;
    document.getElementById("zarulja").style.background =
      this.upaljena ? this.boje[this.indeks] : "gray";
    document.getElementById("stanje").textContent =
      `${this.upaljena ? "Upaljena" : "Ugašena"}, prekidač stisnut ${this.brojKlikova} puta`;
  }
};

// Povezivanje gumba i metode. Strelica čuva "this".
document.getElementById("btnUkljuci").addEventListener("click", () => lampa.prekidac());
document.getElementById("btnBoja").addEventListener("click", () => lampa.promijeniBoju());
lampa.prikazi();
