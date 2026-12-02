// Product catalogue. To use real photos, add an `image` path to any product,
// e.g. image: "images/watch.jpg" — otherwise a coloured placeholder is shown.
const PRODUCTS = [
  { id: 1,  name: "Classic Steel Chronograph", category: "Watches", price: 320, image: "images/steel-chronograph.jpg", hue: 215, featured: true,  description: "40mm steel case, sapphire glass, water resistant to 50m." },
  { id: 2,  name: "Rose Gold Dress Watch",     category: "Watches", price: 410, image: "images/Gold-Dress-watch.jpg", hue: 12,  featured: false, description: "Slim 36mm case with a leather strap and champagne dial." },
  { id: 3,  name: "Diver Automatic",           category: "Watches", price: 560, image: "images/Diver-watch.jpg", hue: 195, featured: true,  description: "Self-winding movement, ceramic bezel, 200m water resistance." },
  { id: 4,  name: "Minimalist Mesh Watch",     category: "Watches", price: 185, image: "images/Mesh-watch.jpg", hue: 40,  featured: false, description: "Ultra-thin face on an adjustable steel mesh bracelet." },
  { id: 5,  name: "Solitaire Ring",            category: "Rings",   price: 480, image: "images/Solitaire-ring.jpg", hue: 270, featured: true,  description: "18k gold plated band with a brilliant-cut stone." },
  { id: 6,  name: "Twisted Gold Band",         category: "Rings",   price: 120, image: "images/Gold-band.jpg", hue: 45,  featured: false, description: "Everyday stacking ring in polished gold vermeil." },
  { id: 7,  name: "Signet Ring",               category: "Rings",   price: 210, image: "images/Signet-ring.jpg", hue: 30,  featured: false, description: "Solid sterling silver, engravable on request." },
  { id: 8,  name: "Pearl Pendant Necklace",    category: "Necklaces", price: 145, image: "images/Pearl-necklace.jpg", hue: 330, featured: true, description: "Freshwater pearl on a 45cm gold-filled chain." },
  { id: 9,  name: "Layered Chain Necklace",    category: "Necklaces", price: 98,  image: "images/Layered-chain-necklace.jpg", hue: 50,  featured: false, description: "Two delicate chains with an adjustable clasp." },
  { id: 10, name: "Initial Charm Necklace",    category: "Necklaces", price: 75,  image: "images/Layered-necklace.jpg", hue: 20,  featured: false, description: "Personal gold charm on a fine 40cm chain." },
  { id: 11, name: "Emerald Drop Necklace",     category: "Necklaces", price: 260, image: "images/Emerald-necklace.jpg", hue: 150, featured: false, description: "Green stone pendant set in sterling silver." },
  { id: 12, name: "Gold Link Bracelet",        category: "Bracelets", price: 135, image: "images/link-bracelet.jpg", hue: 48,  featured: true, description: "Chunky curb links with a secure lobster clasp." },
  { id: 13, name: "Beaded Charm Bracelet",     category: "Bracelets", price: 68,  image: "images/Beaded-bracelet.jpg", hue: 300, featured: false, description: "Hand-strung beads with a gold charm detail." },
  { id: 14, name: "Silver Tennis Bracelet",    category: "Bracelets", price: 230, image: "images/Tennis-bracelet.jpg", hue: 210, featured: false, description: "Sparkling stones set along a flexible silver band." },
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "$" + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}
