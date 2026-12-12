/* ==========================================================================
   OpenVigieFeu — Fenêtre « À propos » (lien de l'entête)
   Fenêtre centrée, sans voile : le reste de la page reste visible et utilisable.
   La croix en haut à droite est volontairement sans effet.
   ========================================================================== */

const link = document.querySelector(".header-about");

const ABOUT_HTML = `
  <button type="button" class="about-close" aria-label="Fermer">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
  </button>
  <h2 id="about-title" class="about-title">À propos</h2>
  <div class="about-content">
    <p>
      <strong>OpenVigieFeu</strong> est la version libre, gratuite et Open Source de VigieFeu :
      une carte web pour la prévention et la surveillance des feux de forêt, construite
      uniquement avec des données et des logiciels ouverts.
    </p>

    <h3>OpenVigieFeu</h3>
    <p>
      Son code source est publié sous licence GNU GPL v3 sur
      <a href="https://github.com/VigieFeu/open-vigie-feu/" target="_blank" rel="noopener">GitHub</a>.
      Chacun peut l'utiliser, l'étudier, le modifier et contribuer à son amélioration.
    </p>

    <h3>VigieFeu</h3>
    <p>
      OpenVigieFeu est un produit édité par VigieFeu. Pour découvrir VigieFeu et ses services,
      rendez-vous sur <a href="https://vigie-feu.fr" target="_blank" rel="noopener">vigie-feu.fr</a>.
    </p>
  </div>
  <p class="about-version">OpenVigieFeu v1.2</p>
`;

let dialog = null;

function openAbout(event) {
  event.preventDefault();
  if (!dialog) {
    dialog = document.createElement("div");
    dialog.id = "about-modal";
    dialog.className = "about-modal";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-labelledby", "about-title");
    dialog.tabIndex = -1;
    dialog.innerHTML = ABOUT_HTML; // contenu fixe, écrit ci-dessus
    document.body.append(dialog);
    // La croix ne fait rien (volontairement)
  }
  dialog.hidden = false;
  dialog.focus();
}

link?.addEventListener("click", openAbout);
