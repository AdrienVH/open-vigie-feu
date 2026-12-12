/* ==========================================================================
   OpenVigieFeu — Sélecteur de langue FR / EN (entête)
   Le choix est mémorisé dans le navigateur, mais ne change pas
   la langue du site : seul le bouton actif change.
   ========================================================================== */

const STORAGE_KEY = "openvigiefeu-lang";

const buttons = document.querySelectorAll(".lang-toggle [data-lang]");

function readStoredLang() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // stockage indisponible (navigation privée stricte, etc.)
  }
}

function selectLang(lang) {
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  }
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // tant pis : le choix ne sera pas conservé
  }
}

const storedLang = readStoredLang();
if (storedLang === "fr" || storedLang === "en") selectLang(storedLang);

for (const button of buttons) {
  button.addEventListener("click", () => selectLang(button.dataset.lang));
}
