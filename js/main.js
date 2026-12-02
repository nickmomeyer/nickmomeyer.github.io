// ---- Dark mode toggle (the initial theme is set in <head> of index.html) ----
const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");

function updateToggleLabel() {
  const dark = root.dataset.theme === "dark";
  toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}

toggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
  updateToggleLabel();
});
updateToggleLabel();

// ---- Click a screenshot to see it full size ----
const lightbox = document.querySelector(".lightbox");
const lightboxImg = lightbox.querySelector("img");

document.querySelectorAll("[data-full]").forEach((button) => {
  button.addEventListener("click", () => {
    // pick the image that is currently visible (light or dark version)
    const img = [...button.querySelectorAll("img")].find((i) => i.offsetParent !== null);
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.showModal();
  });
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });

// ---- Footer year ----
document.getElementById("year").textContent = new Date().getFullYear();
