// ── WhatsApp ──────────────────────────────────────────────────
const WA_NUMBER = "573165614892";
const WA_MESSAGE = encodeURIComponent("¡Parce quiero ordenar! 🍔🌭🍟");
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

// Aplica el link de WA a todos los botones/links de WhatsApp
document.querySelectorAll(".wa-btn, .combo-btn, .social-wa").forEach(el => {
  el.setAttribute("href", WA_URL);
});

// ── Google Maps ───────────────────────────────────────────────
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Dg.+16b+Bis+%2312+Este-1+a+12+Este-41,+Pasto,+Nari%C3%B1o,+Colombia";

document.querySelectorAll(".mapa-btn").forEach(el => {
  el.setAttribute("href", MAPS_URL);
});

