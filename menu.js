// Finder burger-menuen i HTML
const burger = document.querySelector(".burger");

// Finder navigationen i HTML
const nav = document.querySelector("nav");

// Lytter efter et klik på burger-menuen
burger.addEventListener("click", burgerClick);

// Funktion, der åbner og lukker menuen
function burgerClick() {
  // Tilføjer eller fjerner klassen active på burger-menuen
  burger.classList.toggle("active");

  // Tilføjer eller fjerner klassen active på navigationen
  nav.classList.toggle("active");
}

// TICKER

// Finder ticker-båndet i HTML
const ticker = document.querySelector(".ticker");

// Finder det område, hvor ticker-indholdet bevæger sig
const tickerTrack = document.querySelector(".ticker-track");

// Finder teksten og logoerne i ticker-båndet
const tickerContent = document.querySelector(".ticker-content");

// Opretter kopier, indtil ticker-båndet er bredt nok
while (tickerTrack.scrollWidth < ticker.offsetWidth * 2) {
  // Laver en kopi af teksten og logoerne
  const clone = tickerContent.cloneNode(true);

  // Skjuler kopien for skærmlæsere
  clone.setAttribute("aria-hidden", "true");

  // Tilføjer kopien til ticker-båndet
  tickerTrack.appendChild(clone);
}
