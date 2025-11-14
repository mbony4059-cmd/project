// Classe parent
class Livre {
  constructor(titre, auteur, annee) {
    this.titre = titre;
    this.auteur = auteur;
    this.annee = annee;
  }

  info() {
    return `${this.titre} - ${this.auteur} (${this.annee})`;
  }
}

// Classe enfant : Roman
class Roman extends Livre {
  constructor(titre, auteur, annee, genre) {
    super(titre, auteur, annee); // Hérite de Livre
    this.genre = genre;
  }

  info() {
    // surcharge de la méthode parent
    return `${super.info()} [Roman, genre: ${this.genre}]`;
  }
}

// Classe enfant : Magazine
class Magazine extends Livre {
  constructor(titre, auteur, annee, numero) {
    super(titre, auteur, annee);
    this.numero = numero;
  }

  info() {
    return `${super.info()} [Magazine n°${this.numero}]`;
  }
}

// === Test ===
let r = new Roman("Les Misérables", "Victor Hugo", 1862, "Historique");
let m = new Magazine("Science et Vie", "Rédaction", 2023, 450);

console.log(r.info()); // Les Misérables - Victor Hugo (1862) [Roman, genre: Historique]
console.log(m.info()); // Science et Vie - Rédaction (2023) [Magazine n°450]
let 1 = new livre ("titre","auteur","anne");
let B = new livre (1,'genre');