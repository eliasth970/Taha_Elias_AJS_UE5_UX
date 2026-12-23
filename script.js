"use strict";

const liste = document.getElementById("liste");

function afficherLivres(tableau) {
  liste.innerHTML = "";
  for (const livre of tableau) {
    const carte = document.createElement("div");
    carte.className = "col-md-3 mb-3";
    carte.innerHTML = `
      <div class="card"><div class="card-body">
        <h5 class="card-title">${livre.titre}</h5>
        <p class="card-text">${livre.auteur} · ${livre.annee}</p>
      </div></div>`;
    liste.appendChild(carte);
  }
}

fetch("livres.json")
  .then(function (reponse) {
    return reponse.json();
  })
  .then(function (livres) {
    afficherLivres(livres);

    function filtrer(genre) {
      const resultat = livres.filter(function (livre) {
        return livre.genre === genre;
      });
      afficherLivres(resultat);
    }

    document.getElementById("btn-roman").addEventListener("click", function () {
      filtrer("Roman");
    });
    document.getElementById("btn-aventure").addEventListener("click", function () {
      filtrer("Aventure");
    });
    document.getElementById("btn-conte").addEventListener("click", function () {
      filtrer("Conte");
    });
    document.getElementById("btn-fantastique").addEventListener("click", function () {
      filtrer("Fantastique");
    });
  });
