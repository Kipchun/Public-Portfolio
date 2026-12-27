"use strict";

// Highlight the current section without hiding content or taking over scrolling.
const links = Array.from(document.querySelectorAll(".navigation a"));
const sections = links.map(link => document.querySelector(link.hash)).filter(Boolean);

function updateNavigation() {
  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) {
      current = section;
    }
  }
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = sections.at(-1);
  }
  for (const link of links) {
    const active = current && link.hash === "#" + current.id;
    link.classList.toggle("active", Boolean(active));
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

let queued = false;
function scheduleNavigationUpdate() {
  if (queued) return;
  queued = true;
  window.requestAnimationFrame(() => {
    updateNavigation();
    queued = false;
  });
}

window.addEventListener("scroll", scheduleNavigationUpdate, { passive: true });
window.addEventListener("resize", scheduleNavigationUpdate);
window.addEventListener("hashchange", scheduleNavigationUpdate);
scheduleNavigationUpdate();

const printButton = document.querySelector("[data-print]");
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener("click", () => window.print());
}
