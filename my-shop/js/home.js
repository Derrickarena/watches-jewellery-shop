document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-grid");
  featured.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 4).map(productCard).join("");

  const cats = document.getElementById("category-grid");
  cats.innerHTML = CATEGORIES.map(cat => {
    const sample = PRODUCTS.find(p => p.category === cat);
    const count = PRODUCTS.filter(p => p.category === cat).length;
    return `
      <a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="--h:${sample.hue}">
        <span class="category-name">${cat}</span>
        <span class="category-count">${count} items</span>
      </a>`;
  }).join("");

  startWatch();
});

// Moves the hero watch's hands to match the visitor's local time.
function startWatch() {
  const hourHand = document.querySelector(".hand-h");
  const minuteHand = document.querySelector(".hand-m");
  const secondHand = document.querySelector(".hand-s");
  if (!hourHand || !minuteHand || !secondHand) return;

  // People who prefer less motion get a hand that ticks once a second instead of sweeping.
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function tick() {
    const now = new Date();
    const seconds = now.getSeconds() + (reduceMotion ? 0 : now.getMilliseconds() / 1000);
    const minutes = now.getMinutes() + seconds / 60;
    const hours = (now.getHours() % 12) + minutes / 60;

    secondHand.style.setProperty("--a", seconds * 6 + "deg");
    minuteHand.style.setProperty("--a", minutes * 6 + "deg");
    hourHand.style.setProperty("--a", hours * 30 + "deg");

    if (!reduceMotion) requestAnimationFrame(tick);
  }

  tick();
  if (reduceMotion) setInterval(tick, 1000);
}
