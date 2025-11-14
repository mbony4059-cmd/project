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

// Classe Bibliotheque
class Bibliotheque {
  constructor() {
    this.livres = [];
  }

  ajouterLivre(livre) {
    this.livres.push(livre);
  }

  afficherLivres() {
    console.log("📚 Liste des livres :");
    this.livres.forEach(livre => console.log(livre.info()));
  }

  chercherLivre(titre) {
    let trouve = this.livres.find(livre => livre.titre === titre);
    if (trouve) {
      console.log("✅ Livre trouvé :", trouve.info());
    } else {
      console.log("❌ Livre non trouvé");
    }
  }
}
// === Test ===
let livre1 = new Livre("Le Petit Prince", "Antoine de Saint-Exupéry", 1943);
let livre2 = new Livre("1984", "George Orwell", 1949);
let livre3 = new Livre("L'Étranger", "Albert Camus", 1942);

let maBibliotheque = new Bibliotheque();
maBibliotheque.ajouterLivre(livre1);
maBibliotheque.ajouterLivre(livre2);
maBibliotheque.ajouterLivre(livre3);

maBibliotheque.afficherLivres();
maBibliotheque.chercherLivre("1984");
maBibliotheque.chercherLivre("Harry Potter");
