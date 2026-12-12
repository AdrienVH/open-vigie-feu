/* ==========================================================================
   OpenVigieFeu — Fausse perte de connexion
   Au bout de DELAY_MS, une modale impossible à fermer couvre toute la page
   et invite à la rafraîchir. Aucune connexion n'est réellement surveillée.
   ========================================================================== */

const DELAY_MS = 4 * 60 * 1000; // 4 minutes après l'ouverture de la page

const overlay = document.getElementById("connection-lost");
const details = document.getElementById("connection-lost-details");
const reloadButton = document.getElementById("connection-lost-reload");

function showConnectionLost() {
  // Référence de session aléatoire, pour faire « vrai »
  const reference = Math.random().toString(16).slice(2, 10).toUpperCase();
  const time = new Date().toLocaleTimeString("fr-FR");
  details.textContent = `Code NET-408 · Session ${reference} · ${time}`;

  // Tout le reste de la page devient inutilisable (ni clic, ni clavier)
  for (const element of document.body.children) {
    if (element !== overlay) element.inert = true;
  }
  overlay.hidden = false;
  reloadButton.focus();
}

reloadButton.addEventListener("click", () => location.reload());

// La modale ne se ferme pas : Échap est ignoré et le focus reste sur le bouton
overlay.addEventListener("keydown", (event) => {
  if (event.key === "Escape" || event.key === "Tab") {
    event.preventDefault();
    reloadButton.focus();
  }
});

// Un clic à côté ne ferme rien et ne fait pas perdre le focus du bouton
overlay.addEventListener("mousedown", (event) => {
  if (event.target !== reloadButton) {
    event.preventDefault();
    reloadButton.focus();
  }
});

setTimeout(showConnectionLost, DELAY_MS);
