const COLORS = {
  black: { name: "Jet Black", hex: "#0d0d0d" },
  bone: { name: "Bone", hex: "#e9e2d3" },
  charcoal: { name: "Charcoal", hex: "#3a3a3a" },
  sand: { name: "Sand", hex: "#b8a88a" },
  olive: { name: "Olive", hex: "#4b4f3a" },
  stone: { name: "Stone Grey", hex: "#8d8b86" },
  navy: { name: "Midnight", hex: "#1c2233" },
  rust: { name: "Rust", hex: "#8a4b34" },
};

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export const categories = [
  { id: "all", label: "All" },
  { id: "tshirts", label: "Oversized Tees" },
  { id: "graphic", label: "Graphic Tees" },
  { id: "hoodies", label: "Hoodies" },
  { id: "sweatshirts", label: "Sweatshirts" },
  { id: "baggy", label: "Baggy Fits" },
];

// Images live in public/images/products/<slug>-1.jpg, -2.jpg, -3.jpg
const imagesFor = (slug) => [1, 2, 3].map((n) => `/images/products/${slug}-${n}.jpg`);

const make = (product) => ({
  ...product,
  images: imagesFor(product.slug),
  badge: product.isNew ? "New" : product.isBestseller ? "Bestseller" : null,
});

const baseDetails = [
  "Premium combed cotton, pre-washed",
  "Oversized boxy fit, true to size for a relaxed look",
  "Reinforced stitching and ribbed collar",
  "Machine wash cold, inside out",
];

export const products = [
  make({
    id: 1, slug: "void-oversized-tee", name: "Void Oversized Tee", category: "tshirts",
    price: 1799, colors: [COLORS.black, COLORS.bone], isNew: true, isBestseller: false,
    description: "A heavyweight 240 GSM tee with a dropped shoulder and a clean, boxy silhouette. The everyday piece, elevated.",
    details: baseDetails,
  }),
  make({
    id: 2, slug: "monolith-drop-hoodie", name: "Monolith Drop-Shoulder Hoodie", category: "hoodies",
    price: 3999, colors: [COLORS.black, COLORS.charcoal, COLORS.sand], isNew: false, isBestseller: true,
    description: "Our signature hoodie in brushed 400 GSM fleece. Drop shoulders, a double-lined hood and a roomy kangaroo pocket.",
    details: ["400 GSM brushed fleece", "Double-lined hood", "Drop-shoulder oversized fit", "Machine wash cold"],
  }),
  make({
    id: 3, slug: "static-graphic-tee", name: "Static Graphic Tee", category: "graphic",
    price: 1999, colors: [COLORS.bone, COLORS.black], isNew: false, isBestseller: false,
    description: "Distorted signal artwork, screen-printed on soft heavyweight cotton. Cracked-ink finish for a lived-in feel.",
    details: baseDetails,
  }),
  make({
    id: 4, slug: "ashen-heavy-sweatshirt", name: "Ashen Heavyweight Sweatshirt", category: "sweatshirts",
    price: 3299, colors: [COLORS.stone, COLORS.black], isNew: false, isBestseller: false,
    description: "A washed, mineral-dyed crewneck with a thick ribbed hem. Made to be layered, made to last.",
    details: ["380 GSM French terry", "Garment-dyed and washed", "Relaxed boxy fit", "Machine wash cold"],
  }),
  make({
    id: 5, slug: "dune-baggy-cargo", name: "Dune Baggy Cargo", category: "baggy",
    price: 3499, colors: [COLORS.sand, COLORS.olive], isNew: true, isBestseller: false,
    description: "Wide-leg cargos with oversized pockets and an adjustable hem. Built for movement, styled for the street.",
    details: ["Cotton twill", "Wide-leg baggy fit", "Six utility pockets", "Adjustable drawcord hem"],
  }),
  make({
    id: 6, slug: "nocturne-hoodie", name: "Nocturne Limited Hoodie", category: "hoodies",
    price: 4299, colors: [COLORS.navy, COLORS.black], isNew: true, isBestseller: false,
    description: "Limited-run hoodie with tonal embroidery and an oversized silhouette. Numbered, never restocked.",
    details: ["420 GSM heavyweight fleece", "Tonal chest embroidery", "Limited drop, no restock", "Machine wash cold"],
  }),
  make({
    id: 7, slug: "fracture-graphic-tee", name: "Fracture Graphic Tee", category: "graphic",
    price: 1899, colors: [COLORS.black, COLORS.rust], isNew: false, isBestseller: true,
    description: "Bold back print with a fractured typographic layout. Our most-loved graphic tee.",
    details: baseDetails,
  }),
  make({
    id: 8, slug: "mirage-wide-denim", name: "Mirage Wide-Leg Denim", category: "baggy",
    price: 3999, colors: [COLORS.navy, COLORS.stone], isNew: false, isBestseller: false,
    description: "Rigid denim with an ultra-wide leg and a stacked hem. A heavyweight staple.",
    details: ["12 oz rigid denim", "Ultra-wide leg", "Stacked full length", "Wash separately first time"],
  }),
  make({
    id: 9, slug: "relic-boxy-tee", name: "Relic Boxy Tee", category: "tshirts",
    price: 1699, colors: [COLORS.sand, COLORS.black, COLORS.olive], isNew: false, isBestseller: false,
    description: "A cropped boxy tee with a vintage wash and a soft hand-feel. Minimal and sharp.",
    details: baseDetails,
  }),
  make({
    id: 10, slug: "echo-zip-hoodie", name: "Echo Zip Hoodie", category: "hoodies",
    price: 4599, colors: [COLORS.charcoal, COLORS.bone], isNew: false, isBestseller: false,
    description: "A full-zip hoodie with a heavyweight metal zipper and a structured, oversized hood.",
    details: ["400 GSM fleece", "Heavy metal zipper", "Oversized drop shoulder", "Machine wash cold"],
  }),
  make({
    id: 11, slug: "haze-crewneck", name: "Haze Crewneck", category: "sweatshirts",
    price: 2999, colors: [COLORS.bone, COLORS.charcoal], isNew: false, isBestseller: true,
    description: "A soft, brushed-back crewneck with a quiet embroidered mark. Effortless layering.",
    details: ["360 GSM brushed fleece", "Embroidered chest mark", "Relaxed fit", "Machine wash cold"],
  }),
  make({
    id: 12, slug: "atlas-parachute-pants", name: "Atlas Parachute Pants", category: "baggy",
    price: 3799, colors: [COLORS.black, COLORS.olive], isNew: true, isBestseller: false,
    description: "Lightweight nylon parachute pants with a wide leg and toggle hem. Airy, bold, and made to move.",
    details: ["Ripstop nylon blend", "Wide parachute leg", "Elastic waist with drawcord", "Toggle hem"],
  }),
];

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);

export const getRelatedProducts = (product, limit = 4) =>
  products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, limit);