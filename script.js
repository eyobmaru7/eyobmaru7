"use strict";

// Set all repeated external links from one configuration file.
const links = window.PORTFOLIO_LINKS || {};
document.querySelectorAll("[data-link]").forEach((link) => {
  const key = link.dataset.link;
  const value = typeof links[key] === "string" ? links[key].trim() : "";
  let valid = false;
  try {
    const url = new URL(value);
    valid = key === "email" ? url.protocol === "mailto:" && !!url.pathname : url.protocol === "https:";
  } catch (_) {
    // Empty, malformed or unconfigured links remain visibly unavailable.
  }
  if (valid) {
    link.href = value;
    link.removeAttribute("aria-disabled");
    link.removeAttribute("title");
    link.hidden = false;
    if (key !== "email") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  } else {
    link.removeAttribute("href");
    link.setAttribute("aria-disabled", "true");
    link.title = "Link not yet configured";
    if (key !== "email") {
      const label = link.textContent.trim().replace(/↗$/, "").trim();
      link.setAttribute("aria-label", label + " — link not yet configured");
    }
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

// Accessible mobile navigation. Without JavaScript, all nav links remain visible.
const menu = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("nav-links");
const mobile = window.matchMedia("(max-width: 650px)");
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.querySelector("span").textContent = open ? "−" : "+";
  navLinks.classList.toggle("is-collapsed", !open && mobile.matches);
}
function updateMenu() {
  menu.hidden = !mobile.matches;
  setMenu(!mobile.matches);
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
navLinks.addEventListener("click", (event) => {
  if (mobile.matches && event.target.closest("a[href]")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobile.matches && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
mobile.addEventListener("change", updateMenu);
updateMenu();
