"use strict";

(() => {
  const shop = document.querySelector("[data-sunny-shop]");
  if (!shop) return;
  const cards = [...shop.querySelectorAll("[data-shop-category]")];
  const filters = [...shop.querySelectorAll("[data-shop-filter]")];
  const count = shop.querySelector("[data-shop-count]");
  const money = new Intl.NumberFormat("en-IE", {style: "currency", currency: "EUR"});
  let selectedFilter = "all";
  const locale = () => ["de", "is"].includes(document.documentElement.lang) ? document.documentElement.lang : "en";

  function render() {
    const language = locale();
    for (const element of shop.querySelectorAll("[data-shop-en]")) {
      element.textContent = element.dataset[`shop${language[0].toUpperCase()}${language.slice(1)}`] || element.dataset.shopEn;
    }
    for (const element of shop.querySelectorAll("[data-shop-alt-en]")) {
      element.alt = element.dataset[`shopAlt${language[0].toUpperCase()}${language.slice(1)}`] || element.dataset.shopAltEn;
    }
    for (const element of shop.querySelectorAll("[data-shop-aria-en]")) {
      element.setAttribute("aria-label", element.dataset[`shopAria${language[0].toUpperCase()}${language.slice(1)}`] || element.dataset.shopAriaEn);
    }
    let visible = 0;
    for (const card of cards) {
      // pages without their own filter buttons (merch.html) filter the cards themselves
      if (filters.length) card.hidden = selectedFilter !== "all" && card.dataset.shopCategory !== selectedFilter;
      if (!card.hidden) visible++;
      const formatter = language === "en" ? money : new Intl.NumberFormat(language === "de" ? "de-DE" : "is-IS", {style: "currency", currency: "EUR"});
      const chosen = card.querySelector('input[name="variant"]:checked');
      const sizePrices = new Set([...card.querySelectorAll('input[name="variant"]')].map(input => input.dataset.shopPriceValue).filter(Boolean));
      // prices depend on the size: show the lowest price as "from" until a size is chosen
      const fromPrefix = !chosen && (sizePrices.size > 1 || card.dataset.shopPriceVaries === "true") ? {en: "from ", de: "ab ", is: "frá "}[language] : "";
      card.querySelector("[data-shop-price]").textContent = fromPrefix + formatter.format(Number(chosen?.dataset.shopPriceValue || card.dataset.shopPrice));
    }
    count.textContent = language === "de" ? `${visible} Artikel` : language === "is" ? `${visible} vörur` : `${visible} ${visible === 1 ? "item" : "items"}`;
    for (const filter of filters) filter.setAttribute("aria-pressed", String(filter.dataset.shopFilter === selectedFilter));
  }

  for (const filter of filters) {
    filter.addEventListener("click", () => {
      selectedFilter = filter.dataset.shopFilter;
      render();
    });
  }
  const cartText = {
    en: {pick: "Choose a size first.", added: size => `${size} added to your cart.`, view: "View cart"},
    de: {pick: "Wähle zuerst eine Größe.", added: size => `${size} liegt im Warenkorb.`, view: "Zum Warenkorb"},
    is: {pick: "Veldu fyrst stærð.", added: size => `${size} er komin í körfuna.`, view: "Skoða körfu"}
  };
  // same cart storage as merch.html, so the items show up in the cart there
  for (const form of shop.querySelectorAll("[data-shop-cart]")) {
    form.noValidate = true;
    form.addEventListener("submit", event => {
      event.preventDefault();
      const text = cartText[locale()];
      const status = form.querySelector("[data-shop-status]");
      const choice = form.querySelector('input[name="variant"]:checked');
      if (!choice || !/^\d+$/.test(choice.value)) { status.textContent = text.pick; return; }
      const product = form.closest("[data-shop-category]").id;
      let cart;
      try {
        cart = JSON.parse(localStorage.getItem("sunnyCart")) || [];
        const line = cart.find(item => item.v === choice.value);
        if (line) line.q++; else cart.push({v: choice.value, p: product, s: choice.dataset.shopSize, q: 1});
        localStorage.setItem("sunnyCart", JSON.stringify(cart));
      } catch (error) {
        window.location.assign(`https://shop.sunnyeldr.com/cart/${choice.value}:1`);
        return;
      }
      status.replaceChildren(`${text.added(choice.dataset.shopSize)} `, Object.assign(document.createElement("a"), {href: "merch.html#cart", textContent: text.view}));
      // Pages without their own cart drawer (home page): open the cart on the merch page right away.
      if (!document.getElementById("cart")) window.location.assign("merch.html#cart");
    });
    form.addEventListener("change", () => { form.querySelector("[data-shop-status]").textContent = ""; render(); });
  }
  new MutationObserver(render).observe(document.documentElement, {attributes: true, attributeFilter: ["lang"]});
  window.addEventListener("sunny:languagechange", render);
  render();
})();
