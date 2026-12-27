let produits = [];

// 1. Charger les produits depuis produits.json
fetch('produits.json')
  .then(r => r.json())
  .then(data => {
    produits = data;
    remplirFiltresCategories();
    afficher(produits);
    majCompteur(produits);
  });

// 2. Remplir le menu "catégorie" avec les catégories trouvées
function remplirFiltresCategories() {
  const categories = [...new Set(produits.map(p => p.categorie))].sort();
  const sel = document.getElementById('filtre-categorie');
  categories.forEach(c => {
    sel.innerHTML += `<option value="${c}">${c}</option>`;
  });
}

// 3. Afficher une liste de produits
function afficher(liste) {
  const container = document.getElementById('catalogue');
  container.innerHTML = '';

  if (liste.length === 0) {
    container.innerHTML = '<p class="vide">Aucun produit ne correspond.</p>';
    return;
  }

  liste.forEach(p => {
    container.innerHTML += `
      <div class="fiche">
        <img src="${p.image}" alt="${p.nom}" loading="lazy">
        <span class="categorie">${p.categorie}</span>
        <h2>${p.nom}</h2>
        <p>${p.description}</p>
        <p class="prix">${p.prix} €</p>
      </div>`;
  });
}

// 4. Mettre à jour le compteur
function majCompteur(liste) {
  document.getElementById('compteur').textContent =
    `${liste.length} produit(s) affiché(s)`;
}

// 5. Appliquer les 3 filtres
function appliquerFiltres() {
  const cat = document.getElementById('filtre-categorie').value;
  const prix = document.getElementById('filtre-prix').value;
  const recherche = document.getElementById('filtre-recherche').value.toLowerCase();

  const resultat = produits.filter(p => {
    // Filtre catégorie
    if (cat && p.categorie !== cat) return false;

    // Filtre prix
    if (prix) {
      const [min, max] = prix.split('-').map(Number);
      if (p.prix < min || p.prix > max) return false;
    }

    // Filtre recherche
    if (recherche) {
      const texte = `${p.nom} ${p.description} ${p.categorie}`.toLowerCase();
      if (!texte.includes(recherche)) return false;
    }

    return true;
  });

  afficher(resultat);
  majCompteur(resultat);
}

// 6. Écouter les changements sur les filtres
document.querySelectorAll('.filtres select, .filtres input')
  .forEach(el => el.addEventListener('input', appliquerFiltres));