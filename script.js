(function () {
  const toggle = document.getElementById("navToggle");
  const panel = document.getElementById("mobileNav");

  function openMenu() {
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onOutsideClick);
  }

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    document.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("click", onOutsideClick);
  }

  function onKeyDown(e) {
    if (e.key === "Escape") closeMenu();
  }

  function onOutsideClick(e) {
    const within = panel.contains(e.target) || toggle.contains(e.target);
    if (!within) closeMenu();
  }

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    expanded ? closeMenu() : openMenu();
  });

  // Reset state on resize to avoid stuck states switching between breakpoints
  let lastWidth = window.innerWidth;
  window.addEventListener("resize", () => {
    const now = window.innerWidth;
    // When crossing the 900px breakpoint in either direction, close the menu
    const crossed =
      (lastWidth < 900 && now >= 900) || (lastWidth >= 900 && now < 900);
    if (crossed) closeMenu();
    lastWidth = now;
  });
})();
