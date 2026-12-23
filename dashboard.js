"use strict";

fetch("librairie_du_lac_ventes_2026.json")
  .then(function (reponse) {
    return reponse.json();
  })
  .then(function (ventes) {
    let total = 0;
    const mois = {};
    const categories = {};

    for (const vente of ventes) {
      total = total + vente.montant;

      if (mois[vente.mois] === undefined){
        mois[vente.mois] = 0;
      } 
      mois[vente.mois] = mois[vente.mois] + vente.montant;

      if (categories[vente.categorie] === undefined){
        categories[vente.categorie] = 0;
      } 
      categories[vente.categorie] = categories[vente.categorie] + vente.montant;
    }

    document.getElementById("total-ventes").textContent = total + " CHF";
    document.getElementById("total-commandes").textContent = ventes.length;

    new Chart(document.getElementById("graphique"), {
      type: "bar",
      data: {
        labels: Object.keys(mois),
        datasets: [{
          label: "Ventes par mois",
          data: Object.values(mois),
        }],
      },
    });

    new Chart(document.getElementById("graphiqueCategorie"), {
      type: "pie",
      data: {
        labels: Object.keys(categories),
        datasets: [{
          label: "Ventes par catégorie",
          data: Object.values(categories),
        }],
      },
    });
  });
