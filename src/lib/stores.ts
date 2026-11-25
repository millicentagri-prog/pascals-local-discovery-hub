// Demo data for the presentation prototype — not live stock or branch data.
export type Availability = "In stock" | "Low stock" | "Out of stock";
export type Diet = "Vegetarian" | "Vegan" | "Halaal" | "Gluten-free" | "Dairy-free";
export const DIETS: Diet[] = ["Vegetarian", "Vegan", "Halaal", "Gluten-free", "Dairy-free"];

export type Product = { name: string; price: number; availability: Availability; diets?: Diet[] };
export type Branch = { name: string; city: string; lat: number; lng: number; hours: string };
export type Store = { slug: string; name: string; category: string; emoji: string; products: Product[] };

const CITIES = [
  { city: "Johannesburg", mall: "Mall of Africa", lat: -26.0157, lng: 28.1069 },
  { city: "Johannesburg", mall: "Sandton City", lat: -26.1076, lng: 28.0567 },
  { city: "Pretoria", mall: "Menlyn Park", lat: -25.7826, lng: 28.2757 },
  { city: "Cape Town", mall: "Canal Walk", lat: -33.8932, lng: 18.5113 },
  { city: "Cape Town", mall: "V&A Waterfront", lat: -33.9036, lng: 18.4207 },
  { city: "Durban", mall: "Gateway Theatre of Shopping", lat: -29.7275, lng: 31.0669 },
  { city: "Gqeberha", mall: "Greenacres", lat: -33.9502, lng: 25.5786 },
  { city: "East London", mall: "Hemingways Mall", lat: -32.9732, lng: 27.8767 },
  { city: "Bloemfontein", mall: "Mimosa Mall", lat: -29.1156, lng: 26.2045 },
  { city: "Mthatha", mall: "BT Ngebs Mall", lat: -31.5889, lng: 28.7844 },
];

export function branchesFor(name: string): Branch[] {
  const seed = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
  return CITIES.filter((_, i) => (seed + i) % 3 !== 0).map((c) => ({
    name: `${name} ${c.mall}`, city: c.city, lat: c.lat, lng: c.lng,
    hours: seed % 2 ? "08:00 – 20:00" : "09:00 – 21:00",
  }));
}

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

const A: Availability[] = ["In stock", "In stock", "Low stock", "In stock", "Out of stock"];
const p = (list: [string, number, Diet[]?][], off = 0): Product[] =>
  list.map(([name, price, diets], i) => ({ name, price, availability: A[(i + off) % A.length]!, ...(diets ? { diets } : {}) }));

const grocery = (o: number) => p([["White bread 700g", 19.99], ["Full cream milk 2L", 36.99], ["Maize meal 5kg", 79.99], ["Eggs 18 pack", 64.99], ["Sunflower oil 2L", 69.99], ["Chicken portions 2kg", 129.99], ["Washing powder 2kg", 89.99]], o);
const apparel = (o: number) => p([["Men's denim jeans", 299.99], ["Women's summer dress", 349.99], ["Kids' school shoes", 249.99], ["Hoodie", 199.99], ["Sneakers", 499.99], ["School uniform set", 279.99], ["Winter jacket", 599.99]], o);
const electronics = (o: number) => p([["Smartphone 128GB", 3999], ["55\" Smart TV", 7999], ["Laptop 15\"", 8999], ["Bluetooth speaker", 699], ["Microwave 28L", 1499], ["Kettle 1.7L", 299]], o);

export const RETAIL: Store[] = [
  { slug: "shoprite", name: "Shoprite", category: "Supermarket", emoji: "🛒", products: grocery(0) },
  { slug: "checkers", name: "Checkers", category: "Supermarket", emoji: "🛒", products: grocery(1) },
  { slug: "pick-n-pay", name: "Pick n Pay", category: "Supermarket", emoji: "🛒", products: grocery(2) },
  { slug: "boxer", name: "Boxer", category: "Supermarket", emoji: "🛒", products: grocery(3) },
  { slug: "spar", name: "SPAR", category: "Supermarket", emoji: "🛒", products: grocery(4) },
  { slug: "woolworths", name: "Woolworths", category: "Food & Clothing", emoji: "🛍️", products: [...grocery(1).slice(0, 3), ...apparel(2).slice(0, 4)] },
  { slug: "mr-price", name: "Mr Price", category: "Clothing", emoji: "👕", products: apparel(0) },
  { slug: "pep", name: "PEP", category: "Clothing", emoji: "👕", products: apparel(1) },
  { slug: "ackermans", name: "Ackermans", category: "Clothing", emoji: "👕", products: apparel(2) },
  { slug: "edgars", name: "Edgars", category: "Clothing", emoji: "👗", products: apparel(3) },
  { slug: "truworths", name: "Truworths", category: "Clothing", emoji: "👗", products: apparel(4) },
  { slug: "foschini", name: "Foschini", category: "Clothing", emoji: "👗", products: apparel(0) },
  { slug: "jet", name: "Jet", category: "Clothing", emoji: "👕", products: apparel(1) },
  { slug: "markham", name: "Markham", category: "Clothing", emoji: "👔", products: apparel(2) },
  { slug: "cotton-on", name: "Cotton On", category: "Clothing", emoji: "👕", products: apparel(3) },
  { slug: "game", name: "Game", category: "Electronics & Home", emoji: "📺", products: electronics(0) },
  { slug: "makro", name: "Makro", category: "Wholesale", emoji: "📦", products: [...electronics(1).slice(0, 3), ...grocery(2).slice(0, 4)] },
  { slug: "clicks", name: "Clicks", category: "Pharmacy & Beauty", emoji: "💊", products: p([["Paracetamol 24s", 39.99], ["Sunscreen SPF50", 149.99], ["Body lotion 400ml", 69.99], ["Toothpaste 100ml", 29.99], ["Vitamin C 30s", 89.99]]) },
  { slug: "dis-chem", name: "Dis-Chem", category: "Pharmacy & Beauty", emoji: "💊", products: p([["Paracetamol 24s", 37.99], ["Sunscreen SPF50", 139.99], ["Baby formula 900g", 249.99], ["Multivitamin 60s", 159.99], ["Hand sanitiser 500ml", 49.99]], 2) },
];

const V: Diet[] = ["Vegetarian"], VG: Diet[] = ["Vegetarian", "Vegan", "Dairy-free"], H: Diet[] = ["Halaal"];

export const FAST_FOOD: Store[] = [
  { slug: "kfc", name: "KFC", category: "Chicken", emoji: "🍗", products: p([["Streetwise 2 with chips", 54.9, H], ["Zinger burger", 69.9, H], ["Colonel burger", 59.9, H], ["Veggie burger", 59.9, V], ["Corn on the cob", 24.9, [...VG, "Gluten-free"]], ["Coleslaw", 19.9, ["Vegetarian", "Gluten-free"]], ["Krusher", 34.9, V]]) },
  { slug: "mcdonalds", name: "McDonald's", category: "Burgers", emoji: "🍔", products: p([["Big Mac meal", 79.9, H], ["McChicken", 49.9, H], ["Veggie burger", 49.9, V], ["Medium fries", 24.9, [...VG]], ["Garden salad", 39.9, [...VG, "Gluten-free"]], ["McFlurry Oreo", 32.9, V]], 1) },
  { slug: "steers", name: "Steers", category: "Burgers", emoji: "🍔", products: p([["Wacky Wednesday burger", 59.9, H], ["King Steer burger", 99.9, H], ["Veggie burger", 64.9, V], ["Onion rings", 29.9, VG], ["Grilled chicken salad", 69.9, ["Halaal", "Gluten-free"]], ["Milkshake", 34.9, V]], 2) },
  { slug: "debonairs", name: "Debonairs Pizza", category: "Pizza", emoji: "🍕", products: p([["Triple-Decker pizza", 139.9], ["Margherita pizza", 89.9, V], ["Vegan veggie pizza", 109.9, VG], ["Chicken & mushroom pizza", 119.9, H], ["Gluten-free base pizza", 129.9, ["Vegetarian", "Gluten-free"]], ["Garlic bread", 39.9, V]], 3) },
  { slug: "wimpy", name: "Wimpy", category: "Family restaurant", emoji: "☕", products: p([["Wimpy breakfast", 79.9], ["Cheese burger", 89.9], ["Veggie breakfast", 74.9, V], ["Grilled chicken salad", 84.9, ["Gluten-free"]], ["Moer koffie", 29.9, VG], ["Toasted sandwich", 54.9, V]], 4) },
  { slug: "mugg-bean", name: "Mugg & Bean", category: "Café", emoji: "☕", products: p([["Bottomless coffee", 39.9, VG], ["Chicken wrap", 99.9], ["Vegan bowl", 109.9, [...VG, "Gluten-free"]], ["Muffin", 39.9, V], ["Eggs Benedict", 109.9, V]], 0) },
  { slug: "nandos", name: "Nando's", category: "Chicken", emoji: "🌶️", products: p([["Quarter chicken & chips", 89.9, ["Halaal", "Gluten-free"]], ["Chicken burger", 84.9, H], ["Veggie burger", 79.9, V], ["Spicy rice", 29.9, VG], ["Garden salad", 49.9, [...VG, "Gluten-free"]]], 1) },
  { slug: "chicken-licken", name: "Chicken Licken", category: "Chicken", emoji: "🍗", products: p([["Soul Fire wings", 64.9, H], ["Hotwings 6", 54.9, H], ["Big John burger", 69.9, H], ["Chips large", 29.9, VG], ["Pap & gravy", 24.9, ["Vegetarian"]]], 2) },
  { slug: "roman-pizza", name: "Roman's Pizza", category: "Pizza", emoji: "🍕", products: p([["Large Regina pizza", 99.9], ["Large Margherita", 69.9, V], ["Vegan pizza", 89.9, VG], ["Halaal chicken pizza", 99.9, H]], 3) },
  { slug: "fishaways", name: "Fishaways", category: "Seafood", emoji: "🐟", products: p([["Hake & chips", 79.9, H], ["Calamari meal", 89.9, H], ["Grilled hake (no batter)", 89.9, ["Halaal", "Gluten-free", "Dairy-free"]], ["Chips", 24.9, VG]], 4) },
];
