const burger = document.querySelector(".burger");
const nav = document.querySelector("nav");

burger.addEventListener("click", burgerClick);

function burgerClick() {
  burger.classList.toggle("active");
  nav.classList.toggle("active");
}

// TICKER

const ticker = document.querySelector(".ticker");
const tickerTrack = document.querySelector(".ticker-track");
const tickerContent = document.querySelector(".ticker-content");

// Opret kopier, indtil båndet er bredt nok
while (tickerTrack.scrollWidth < ticker.offsetWidth * 2) {
  const clone = tickerContent.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  tickerTrack.appendChild(clone);
}
