"use strict";

// Merch cards: category filter and size choice. The cart lives only in the official Shopify shop:
// "Add to cart" opens shop.sunnyeldr.com/cart/add with the chosen size (no form, cart or checkout on this site).
(() => {
  const SHOP = "https://shop.sunnyeldr.com";
  const cards = [...document.querySelectorAll(".eldr-card[data-category]")];
  if (!cards.length) return;
  const filters = [...document.querySelectorAll("[data-card-filter]")];
  const count = document.querySelector("[data-card-count]");

  function applyFilter(value) {
    let visible = 0;
    for (const card of cards) {
      card.hidden = value !== "all" && card.dataset.category !== value;
      if (!card.hidden) visible++;
    }
    for (const button of filters) button.setAttribute("aria-pressed", String(button.dataset.cardFilter === value));
    if (count) count.textContent = `${visible} ${visible === 1 ? "item" : "items"}`;
  }
  for (const button of filters) button.addEventListener("click", () => applyFilter(button.dataset.cardFilter));

  for (const card of cards) {
    const buy = card.querySelector("[data-add-to-cart]");
    const status = card.querySelector("[data-card-status]");
    const productUrl = buy.getAttribute("href");
    card.addEventListener("change", (event) => {
      if (!event.target.matches('input[name$="-size"]')) return;
      buy.href = `${SHOP}/cart/add?id=${encodeURIComponent(event.target.value)}&quantity=1`;
      status.textContent = "";
      // larger sizes can cost more: show the price of the chosen size (same as in the shop)
      const price = card.querySelector(".eldr-card__price");
      if (price && event.target.dataset.price) price.textContent = `€${Number(event.target.dataset.price).toFixed(2)}`;
    });
    buy.addEventListener("click", (event) => {
      if (card.querySelector('input[name$="-size"]:checked')) return;
      event.preventDefault();
      status.textContent = "Choose a size first.";
      card.querySelector('input[name$="-size"]')?.focus();
    });
    buy.dataset.productUrl = productUrl;
  }
})();
