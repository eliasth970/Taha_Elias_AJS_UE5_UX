"use strict";

// J'utilise localStorage : je veux retrouver les demandes demain,
// même si je ferme le navigateur.

const form = document.getElementById("form-demande");
const message = document.getElementById("message");
const liste = document.getElementById("liste-demandes");

function afficherErreur(texte) {
  message.textContent = texte;
  message.classList.add("erreur");
  message.classList.remove("ok");
}

function afficherSucces(texte) {
  message.textContent = texte;
  message.classList.add("ok");
  message.classList.remove("erreur");
}

function lireDemandes() {
  const texte = localStorage.getItem("demandes");
  if (texte === null) {
    return [];
  }
  return JSON.parse(texte);
}

function afficherDemandes() {
  const demandes = lireDemandes();
  liste.innerHTML = "";
  for (const demande of demandes) {
    const ligne = document.createElement("tr");
    ligne.innerHTML = `
      <td>${demande.titre}</td>
      <td>${demande.annee}</td>
      <td>${demande.categorie}</td>
      <td>${demande.budget}</td>`;
    liste.appendChild(ligne);
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(form);
  const titre = formData.get("titre");
  const annee = Number(formData.get("annee"));
  const categorie = formData.get("categorie");
  const budget = Number(formData.get("budget"));

  if (titre.length < 2) {
    afficherErreur("Le titre doit avoir au moins 2 caractères.");
    return;
  }
  if (annee < 1900 || annee > 2027) {
    afficherErreur("L'année doit être entre 1900 et 2027.");
    return;
  }
  if (categorie === "") {
    afficherErreur("Choisis une catégorie.");
    return;
  }
  if (budget < 1) {
    afficherErreur("Le budget doit être d'au moins 1 CHF.");
    return;
  }

  // Tout est bon : on enregistre la demande dans le localStorage
  const demandes = lireDemandes();
  demandes.push({ titre: titre, annee: annee, categorie: categorie, budget: budget });
  localStorage.setItem("demandes", JSON.stringify(demandes));

  form.reset();
  afficherSucces("Demande enregistrée !");
  afficherDemandes();
});

// Au chargement de la page : afficher les demandes déjà enregistrées
afficherDemandes();

