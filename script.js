const year = document.querySelector("#year");
const glows = document.querySelectorAll(".glow");

if (year) year.textContent = new Date().getFullYear();

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 18;
    const y = (event.clientY / window.innerHeight - 0.5) * 18;
    glows.forEach((glow, index) => {
      const depth = index + 1;
      glow.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });
  });
}
