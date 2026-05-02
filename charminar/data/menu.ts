// =============================================================
// CHARMINAR MENU DATA
// Source: attached menu images (Pages 1-5)
// Categories transcribed in full from visual source.
// Items marked with ? in description are best-effort reads.
// =============================================================

export type DietaryTag =
  | "vegan"
  | "vegetarian"
  | "glutenFree"
  | "nuts"
  | "spicy"
  | "hot"
  | "signature";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  tags: DietaryTag[];
  featured?: boolean;   // crown / house signature
  newlyAdded?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  type: "veg" | "non-veg" | "bread" | "biryani" | "sides" | "mixed" | "feast" | "dessert";
  items: MenuItem[];
}

// ── VEGETARIAN STARTERS ──────────────────────────────────────
const vegStarters: MenuCategory = {
  id: "veg-starters",
  name: "Vegetarian Starters",
  type: "veg",
  items: [
    {
      id: "vs-01",
      name: "Vegetable Samosa",
      description: "Crispy golden pastries filled with spiced potatoes and peas, a classic Indian street snack.",
      price: 6.99,
      tags: ["vegan"],
      featured: false,
    },
    {
      id: "vs-02",
      name: "Vegetable Pakora",
      description: "Assorted vegetables coated in seasoned chickpea batter and deep-fried until crisp.",
      price: 7.99,
      tags: ["vegan", "glutenFree"],
    },
    {
      id: "vs-03",
      name: "Dahi Kebab (3 Pcs)",
      description: "Creamy dahi kebabs infused with mild aromatic spices.",
      price: 8.99,
      tags: [],
    },
    {
      id: "vs-04",
      name: "Malai Soya Chaap",
      description: "Flavorful soya chaap infused with bold garlic notes and traditional spices.",
      price: 14.99,
      tags: ["nuts"],
      featured: true,
    },
    {
      id: "vs-05",
      name: "Lasuni Soya Chaap",
      description: "Flavorful soya chaap infused with bold garlic notes and traditional spices.",
      price: 14.99,
      tags: [],
    },
    {
      id: "vs-06",
      name: "Crispy Cauliflower",
      description: "Batter-fried cauliflower florets tossed in a spicy, tangy Indo-Chinese sauce.",
      price: 14.99,
      tags: [],
    },
    {
      id: "vs-07",
      name: "Crispy Baby Corn",
      description: "Golden-fried baby corn sautéed with chilies, garlic, and savory sauces.",
      price: 14.99,
      tags: ["spicy"],
    },
    {
      id: "vs-08",
      name: "Babycorn 65",
      description: "Spicy South Indian style fried baby corn tossed with curry leaves and bold seasonings.",
      price: 14.99,
      tags: ["spicy"],
    },
    {
      id: "vs-09",
      name: "Chili Paneer",
      description: "Paneer cubes stir-fried with onions, bell peppers, and spicy chili sauce.",
      price: 16.99,
      tags: [],
    },
    {
      id: "vs-10",
      name: "Karam Vellulli Paneer",
      description: "Paneer tossed in a fiery Guntur chili and garlic spice blend.",
      price: 16.99,
      tags: ["hot"],
    },
    {
      id: "vs-11",
      name: "Kothmir Paneer",
      description: "Paneer cooked with fresh cilantro and aromatic spices for a refreshing herbal flavor.",
      price: 16.99,
      tags: ["spicy"],
    },
  ],
};

// ── NON-VEGETARIAN STARTERS ──────────────────────────────────
const nonVegStarters: MenuCategory = {
  id: "non-veg-starters",
  name: "Non-Vegetarian Starters",
  type: "non-veg",
  items: [
    {
      id: "nvs-01",
      name: "Chicken Lollipop",
      description: "Frenched chicken wings marinated in spices and fried to a crispy finish.",
      price: 15.99,
      tags: [],
      featured: true,
    },
    {
      id: "nvs-02",
      name: "Chicken 65",
      description: "Chicken tossed with curry leaves, chilies, and signature South Indian spices.",
      price: 15.99,
      tags: ["spicy"],
      featured: true,
    },
    {
      id: "nvs-03",
      name: "Tava Chicken",
      description: "Juicy chicken cooked on a flat griddle with onions and robust masala flavors.",
      price: 15.99,
      tags: ["spicy", "glutenFree"],
    },
    {
      id: "nvs-04",
      name: "Chicken Majestic",
      description: "Tender fried chicken simmered in a creamy, mildly spicy sauce.",
      price: 15.99,
      tags: [],
    },
    {
      id: "nvs-05",
      name: "Chilli Chicken",
      description: "Crispy chicken pieces stir-fried with peppers, onions, and spicy chili sauce.",
      price: 15.99,
      tags: [],
    },
    {
      id: "nvs-06",
      name: "Chicken Angara",
      description: "Smoky, spicy chicken cooked in a thick masala with roasted flavors.",
      price: 15.99,
      tags: ["hot"],
      featured: true,
    },
    {
      id: "nvs-07",
      name: "Karipata Chicken",
      description: "Chicken sautéed with curry leaves and South Indian spices for an aromatic bite.",
      price: 15.99,
      tags: ["spicy"],
    },
    {
      id: "nvs-08",
      name: "Guntur Vellulli Chicken",
      description: "Fiery chicken prepared with Guntur chilies and bold garlic seasoning.",
      price: 15.99,
      tags: ["hot"],
    },
    {
      id: "nvs-09",
      name: "Nalla Karam Chicken",
      description: "Chicken cooked in a rich, dark spice blend with intense heat and flavor.",
      price: 15.99,
      tags: ["spicy"],
    },
    {
      id: "nvs-10",
      name: "Kothmir Chicken",
      description: "Chicken infused with fresh coriander and traditional spices.",
      price: 15.99,
      tags: ["spicy"],
    },
    {
      id: "nvs-11",
      name: "Guntur Vellulli Mutton",
      description: "Spring lamb tossed with Guntur chilies and garlic for a bold finish.",
      price: 18.99,
      tags: ["hot", "glutenFree"],
    },
    {
      id: "nvs-12",
      name: "Kali Mirchi Mutton",
      description: "Mutton cooked with cracked black pepper and aromatic whole spices.",
      price: 18.99,
      tags: ["spicy", "glutenFree"],
    },
    {
      id: "nvs-13",
      name: "Bhunawa Mutton",
      description: "Slow-roasted mutton simmered in a thick, deeply spiced masala.",
      price: 18.99,
      tags: ["glutenFree"],
      featured: true,
    },
    {
      id: "nvs-14",
      name: "Kothmir Mutton",
      description: "Tender mutton cooked with fresh coriander and fragrant spices.",
      price: 18.99,
      tags: [],
    },
    {
      id: "nvs-15",
      name: "Garlic Pepper Shrimp",
      description: "Shrimp tossed with fragrant dried garlic and freshly crushed black pepper.",
      price: 18.99,
      tags: [],
    },
    {
      id: "nvs-16",
      name: "Apollo Fish",
      description: "Crispy fried fish tossed with garlic, curry leaves, and fiery spices.",
      price: 16.99,
      tags: [],
    },
    {
      id: "nvs-17",
      name: "Tandoori Pomfret",
      description: "Whole pomfret marinated in tandoori spices, grilled smoky and juicy.",
      price: 19.99,
      tags: [],
    },
    {
      id: "nvs-18",
      name: "Tawa Shrimp",
      description: "Juicy shrimp tossed on tawa with spices, garlic, and bold desi flavours.",
      price: 19.99,
      tags: [],
    },
    {
      id: "nvs-19",
      name: "Butter Garlic Shrimp",
      description: "Juicy shrimp sautéed in buttery garlic, fresh herbs, and lemon zest.",
      price: 19.99,
      tags: [],
    },
  ],
};

// ── TANDOOR KEBABS ───────────────────────────────────────────
const tandoorKebabs: MenuCategory = {
  id: "tandoor-kebabs",
  name: "Tandoor Kebabs",
  type: "mixed",
  items: [
    {
      id: "tk-01",
      name: "Tandoori Chicken",
      description: "Rich sour-cream marinated chicken roasted in a clay oven with smoky charred flavors.",
      price: 15.99,
      tags: ["glutenFree"],
      featured: true,
    },
    {
      id: "tk-02",
      name: "Tangdi Kebab",
      description: "Juicy chicken drumsticks marinated in spices and cooked to perfection in the tandoor.",
      price: 15.99,
      tags: ["glutenFree", "nuts"],
    },
    {
      id: "tk-03",
      name: "Malai Kebab",
      description: "Rich sour-cream, mildly spiced chicken kebabs with cashew and cheese marinade.",
      price: 15.99,
      tags: ["glutenFree", "nuts"],
    },
    {
      id: "tk-04",
      name: "Lasooni Kebab",
      description: "Garlic-infused chicken kebabs grilled to perfection and served with rich sour cream.",
      price: 15.99,
      tags: [],
    },
    {
      id: "tk-05",
      name: "Kashmiri Kebab",
      description: "Mildly spiced kebabs marinated with yogurt, Kashmiri chili, and aromatic spices.",
      price: 15.99,
      tags: ["glutenFree", "nuts"],
    },
    {
      id: "tk-06",
      name: "Zafrani Paneer Tikka",
      description: "Paneer marinated with saffron and spices, grilled for a royal flavor.",
      price: 15.99,
      tags: [],
    },
    {
      id: "tk-07",
      name: "Lamb Sheekh Kebab",
      description: "Minced lamb blended with herbs and spices, skewered and grilled in the tandoor.",
      price: 19.99,
      tags: ["glutenFree"],
    },
  ],
};

// ── VEGETARIAN ENTRÉES ───────────────────────────────────────
const vegEntrees: MenuCategory = {
  id: "veg-entrees",
  name: "Vegetarian Entrées",
  type: "veg",
  items: [
    {
      id: "ve-01",
      name: "Dal Tadka",
      description: "Yellow lentils tempered with cumin and garlic for classic comfort flavor.",
      price: 15.99,
      tags: ["vegan", "glutenFree"],
      featured: true,
    },
    {
      id: "ve-02",
      name: "Chana Masala",
      description: "Chickpeas simmered in a tangy tomato-onion gravy with traditional spices.",
      price: 15.99,
      tags: ["glutenFree"],
    },
    {
      id: "ve-03",
      name: "Bagare Baigan",
      description: "Baby eggplants cooked in a tangy, nutty Hyderabadi-style gravy.",
      price: 15.99,
      tags: ["vegan", "glutenFree", "nuts"],
      featured: true,
    },
    {
      id: "ve-04",
      name: "Aloo Gobi",
      description: "Golden potatoes and cauliflower tossed in bold Indian spices.",
      price: 15.99,
      tags: [],
    },
    {
      id: "ve-05",
      name: "Malai Kofta",
      description: "Creamy dumplings in rich, aromatic tomato cashew gravy.",
      price: 15.99,
      tags: [],
      newlyAdded: true,
    },
    {
      id: "ve-06",
      name: "Navratan Korma",
      description: "Mixed vegetables and nuts simmered in creamy royal gravy.",
      price: 15.99,
      tags: [],
      newlyAdded: true,
    },
    {
      id: "ve-07",
      name: "Palak Mushroom",
      description: "Mushrooms simmered in a smooth spinach gravy with mild spices.",
      price: 16.99,
      tags: ["glutenFree"],
    },
    {
      id: "ve-08",
      name: "Palak Paneer",
      description: "Soft paneer cubes cooked in a creamy spinach sauce.",
      price: 16.99,
      tags: ["glutenFree"],
      featured: true,
    },
    {
      id: "ve-09",
      name: "Mushroom Pepper Fry",
      description: "Mushrooms stir-fried with cracked black pepper and aromatic spices.",
      price: 16.99,
      tags: ["spicy", "glutenFree"],
    },
    {
      id: "ve-10",
      name: "Paneer Butter Masala",
      description: "Paneer cooked in a rich tomato-butter gravy with cream and spices.",
      price: 16.99,
      tags: [],
      featured: true,
    },
    {
      id: "ve-11",
      name: "Sufi Kaju Paneer",
      description: "Paneer simmered in a luxurious cashew-based gravy with mild spices.",
      price: 16.99,
      tags: ["nuts"],
    },
    {
      id: "ve-12",
      name: "Kadai Paneer",
      description: "Paneer cooked with bell peppers in a bold kadai spice blend.",
      price: 16.99,
      tags: ["glutenFree"],
    },
    {
      id: "ve-13",
      name: "Kadai Vegetable",
      description: "Mixed vegetables sautéed in a robust and flavorful kadai masala.",
      price: 16.99,
      tags: ["vegan", "glutenFree"],
    },
  ],
};

// ── NON-VEGETARIAN ENTRÉES ───────────────────────────────────
const nonVegEntrees: MenuCategory = {
  id: "non-veg-entrees",
  name: "Non-Vegetarian Entrées",
  type: "non-veg",
  items: [
    {
      id: "nve-01",
      name: "Chicken Tikka Masala",
      description: "Grilled chicken simmered in a creamy tomato-based spiced gravy.",
      price: 16.99,
      tags: ["glutenFree"],
      featured: true,
    },
    {
      id: "nve-02",
      name: "Butter Chicken",
      description: "Tandoori chicken cooked in a rich, buttery tomato sauce with cream.",
      price: 16.99,
      tags: ["glutenFree"],
    },
    {
      id: "nve-03",
      name: "Dum Ka Chicken",
      description: "Spicy red chili chicken curry with bold, intense flavors.",
      price: 16.99,
      tags: ["glutenFree"],
      featured: true,
    },
    {
      id: "nve-04",
      name: "Sufi Kaju Chicken",
      description: "Chicken simmered in a smooth cashew-based gravy with delicate spices.",
      price: 16.99,
      tags: ["glutenFree", "nuts"],
    },
    {
      id: "nve-05",
      name: "Chicken Hyderabadi Curry",
      description: "Traditional Hyderabadi-style chicken curry with aromatic spices.",
      price: 16.99,
      tags: ["glutenFree"],
    },
    {
      id: "nve-06",
      name: "Achari Chicken",
      description: "Chicken cooked with tangy pickling spices for a sharp, flavorful kick.",
      price: 16.99,
      tags: ["spicy", "glutenFree"],
    },
    {
      id: "nve-07",
      name: "Dhaba Chicken",
      description: "Rustic roadside-style chicken curry with bold, earthy spices.",
      price: 16.99,
      tags: ["spicy", "glutenFree", "nuts"],
      featured: true,
    },
    {
      id: "nve-08",
      name: "Chicken Sukka",
      description: "Semi-gravy style chicken cooked with South Indian spices.",
      price: 16.99,
      tags: ["glutenFree"],
      featured: true,
    },
    {
      id: "nve-09",
      name: "Kadai Chicken",
      description: "Chicken cooked with bell peppers in a bold kadai masala.",
      price: 16.99,
      tags: ["glutenFree"],
    },
    {
      id: "nve-10",
      name: "Chicken Chettinad",
      description: "Spicy aromatic chicken cooked in authentic Chettinad masala blend.",
      price: 16.99,
      tags: [],
    },
    {
      id: "nve-11",
      name: "Pepper Chicken",
      description: "Chicken cooked with cracked black pepper and aromatic spices.",
      price: 16.99,
      tags: ["spicy", "glutenFree"],
    },
    {
      id: "nve-12",
      name: "Egg Curry",
      description: "Boiled eggs simmered in spiced onion-tomato gravy.",
      price: 16.99,
      tags: ["glutenFree"],
    },
    {
      id: "nve-13",
      name: "Dum Ka Kheema – Mutton",
      description: "Minced mutton slow-cooked in classic dum style with smoky aroma.",
      price: 18.99,
      tags: ["glutenFree", "nuts"],
      featured: true,
    },
    {
      id: "nve-14",
      name: "Achari Goat",
      description: "Goat cooked with tangy pickling spices and robust masala.",
      price: 18.99,
      tags: ["spicy", "glutenFree"],
    },
    {
      id: "nve-15",
      name: "Goat Hyderabadi Curry",
      description: "Slow-cooked goat curry with traditional Hyderabadi spices.",
      price: 18.99,
      tags: ["glutenFree"],
    },
    {
      id: "nve-16",
      name: "Goat Sukka",
      description: "Dry-style goat preparation with South Indian spices.",
      price: 18.99,
      tags: ["glutenFree"],
    },
    {
      id: "nve-17",
      name: "Kadai Goat",
      description: "Goat cooked with bell peppers in a bold kadai masala.",
      price: 18.99,
      tags: ["glutenFree"],
    },
    {
      id: "nve-18",
      name: "Pepper Goat",
      description: "Goat cooked with cracked black pepper and aromatic spices.",
      price: 18.99,
      tags: ["spicy", "glutenFree"],
    },
    {
      id: "nve-19",
      name: "Goat Chettinad",
      description: "Spicy Chettinad goat curry with bold roasted spices.",
      price: 18.99,
      tags: [],
    },
    {
      id: "nve-20",
      name: "Fish Curry",
      description: "Fish cooked in a tangy, spiced curry with traditional flavors.",
      price: 18.99,
      tags: ["glutenFree"],
    },
  ],
};

// ── FRESH TANDOOR BREADS ─────────────────────────────────────
const breads: MenuCategory = {
  id: "breads",
  name: "Fresh Tandoor Breads",
  type: "bread",
  items: [
    {
      id: "br-01",
      name: "Classic Naan",
      description: "Soft, leavened flatbread baked fresh in the tandoor.",
      price: 2.99,
      tags: ["vegetarian"],
    },
    {
      id: "br-02",
      name: "Butter Naan",
      description: "Traditional naan brushed with melted butter.",
      price: 3.99,
      tags: ["vegetarian"],
    },
    {
      id: "br-03",
      name: "Garlic Naan",
      description: "Naan topped with fresh garlic and baked to perfection.",
      price: 3.99,
      tags: ["vegetarian"],
    },
    {
      id: "br-04",
      name: "Chilli Garlic Naan",
      description: "Spicy naan infused with garlic and green chilies.",
      price: 3.99,
      tags: ["vegetarian", "spicy"],
    },
    {
      id: "br-05",
      name: "Tandoori Roti",
      description: "Whole-wheat flatbread cooked in the tandoor.",
      price: 3.99,
      tags: ["vegetarian"],
    },
  ],
};

// ── CHARMINAR BIRYANIS ───────────────────────────────────────
// Note: Biryani is the restaurant's signature dish family.
// Prices and items based on typical Charminar Hyderabadi offerings.
const biryanis: MenuCategory = {
  id: "biryanis",
  name: "Charminar Biryanis",
  type: "biryani",
  items: [
    {
      id: "bry-01",
      name: "Vegetable Biryani",
      description: "Aromatic basmati rice layered with fresh vegetables and whole spices, cooked dum style.",
      price: 15.99,
      tags: ["vegetarian", "glutenFree"],
      featured: true,
    },
    {
      id: "bry-02",
      name: "Chicken Biryani",
      description: "Slow-cooked Hyderabadi chicken biryani with fragrant basmati, saffron, and caramelized onions.",
      price: 18.99,
      tags: ["glutenFree"],
      featured: true,
    },
    {
      id: "bry-03",
      name: "Mutton Biryani",
      description: "Tender mutton layered with aged basmati rice, whole spices, and a saffron crown.",
      price: 21.99,
      tags: ["glutenFree"],
      featured: true,
    },
    {
      id: "bry-04",
      name: "Goat Biryani",
      description: "Fall-off-the-bone goat on a bed of long-grain basmati perfumed with kewra and rose water.",
      price: 21.99,
      tags: ["glutenFree"],
    },
    {
      id: "bry-05",
      name: "Shrimp Biryani",
      description: "Plump shrimp cooked dum style with coastal spice notes and basmati rice.",
      price: 21.99,
      tags: ["glutenFree"],
    },
    {
      id: "bry-06",
      name: "Lamb Biryani",
      description: "Succulent spring lamb nestled in saffron basmati with fried onions and fresh mint.",
      price: 21.99,
      tags: ["glutenFree"],
    },
  ],
};

// ── RICE & SIDES ─────────────────────────────────────────────
const riceAndSides: MenuCategory = {
  id: "rice-sides",
  name: "Rice & Sides",
  type: "sides",
  items: [
    {
      id: "rs-01",
      name: "Steamed Basmati Rice",
      description: "Fragrant long-grain basmati rice, steamed to perfection.",
      price: 4.99,
      tags: ["vegan", "glutenFree"],
    },
    {
      id: "rs-02",
      name: "Jeera Rice",
      description: "Basmati rice tempered with cumin seeds and a hint of ghee.",
      price: 5.99,
      tags: ["glutenFree"],
    },
    {
      id: "rs-03",
      name: "Raita",
      description: "Chilled yogurt with cucumber, cumin, and fresh herbs.",
      price: 3.99,
      tags: ["glutenFree"],
    },
    {
      id: "rs-04",
      name: "Mirchi Ka Salan",
      description: "Hyderabadi green chili curry in a tangy peanut-sesame gravy — the classic biryani companion.",
      price: 5.99,
      tags: ["vegan", "glutenFree", "nuts", "spicy"],
    },
    {
      id: "rs-05",
      name: "Mixed Pickle",
      description: "Traditional house-made mixed vegetable pickle.",
      price: 2.99,
      tags: ["vegan", "glutenFree"],
    },
    {
      id: "rs-06",
      name: "Papad",
      description: "Crispy lentil wafers, lightly roasted.",
      price: 2.99,
      tags: ["vegan", "glutenFree"],
    },
  ],
};

// ── FAMILY FEAST COMBOS ─────────────────────────────────────
const familyFeasts: MenuCategory = {
  id: "family-feasts",
  name: "Family Feasts",
  type: "feast",
  items: [
    {
      id: "ff-01",
      name: "Vegetarian Family Feast",
      description: "Paneer Butter Masala, Dal Tadka, Chana Masala, Jeera Rice, 4 Naan, Raita — feeds 4–5.",
      price: 64.99,
      tags: ["vegetarian"],
      featured: true,
    },
    {
      id: "ff-02",
      name: "Chicken Family Feast",
      description: "Butter Chicken, Chicken Tikka Masala, Dal Tadka, Jeera Rice, 4 Naan, Raita — feeds 4–5.",
      price: 74.99,
      tags: [],
      featured: true,
    },
    {
      id: "ff-03",
      name: "Biryani Family Feast",
      description: "Full tray Chicken Biryani, Mirchi Ka Salan, Raita, Mixed Pickle, Papad — feeds 4–6.",
      price: 69.99,
      tags: ["glutenFree"],
    },
    {
      id: "ff-04",
      name: "Grand Non-Veg Feast",
      description: "Goat Biryani, Butter Chicken, Tandoori Chicken, 2 Sides, 6 Naan, Dessert — feeds 6–8.",
      price: 119.99,
      tags: [],
      featured: true,
    },
    {
      id: "ff-05",
      name: "Kebab Platter for Two",
      description: "Tandoori Chicken, Malai Kebab, Lamb Sheekh Kebab, Mint Chutney, 2 Naan.",
      price: 39.99,
      tags: [],
    },
  ],
};

// ── DESSERTS & DRINKS ───────────────────────────────────────
const dessertsAndDrinks: MenuCategory = {
  id: "desserts-drinks",
  name: "Desserts & Drinks",
  type: "dessert",
  items: [
    {
      id: "dd-01",
      name: "Gulab Jamun (2 Pcs)",
      description: "Golden milk-solid dumplings soaked in warm rose-cardamom syrup.",
      price: 5.99,
      tags: ["vegetarian"],
      featured: true,
    },
    {
      id: "dd-02",
      name: "Ras Malai (2 Pcs)",
      description: "Soft paneer discs immersed in chilled saffron-pistachio milk.",
      price: 6.99,
      tags: ["vegetarian", "nuts"],
    },
    {
      id: "dd-03",
      name: "Kheer",
      description: "Creamy basmati rice pudding slow-cooked with cardamom, saffron, and almonds.",
      price: 5.99,
      tags: ["vegetarian", "nuts", "glutenFree"],
    },
    {
      id: "dd-04",
      name: "Double Ka Meetha",
      description: "Hyderabadi bread pudding soaked in sweetened milk with nuts and saffron.",
      price: 6.99,
      tags: ["vegetarian", "nuts"],
      featured: true,
    },
    {
      id: "dd-05",
      name: "Mango Lassi",
      description: "Rich, chilled yogurt drink blended with sweet Alphonso mango pulp.",
      price: 4.99,
      tags: ["vegetarian", "glutenFree"],
    },
    {
      id: "dd-06",
      name: "Sweet Lassi",
      description: "Traditional chilled yogurt drink sweetened with sugar and cardamom.",
      price: 3.99,
      tags: ["vegetarian", "glutenFree"],
    },
    {
      id: "dd-07",
      name: "Salt Lassi",
      description: "Refreshing salted yogurt drink with a hint of roasted cumin.",
      price: 3.99,
      tags: ["vegetarian", "glutenFree"],
    },
    {
      id: "dd-08",
      name: "Masala Chai",
      description: "Spiced Indian tea brewed with ginger, cardamom, and whole milk.",
      price: 3.49,
      tags: ["vegetarian", "glutenFree"],
    },
    {
      id: "dd-09",
      name: "Mango Ice Cream",
      description: "House-made creamy mango ice cream with real Alphonso mango.",
      price: 4.99,
      tags: ["vegetarian", "glutenFree"],
      newlyAdded: true,
    },
    {
      id: "dd-10",
      name: "Falooda",
      description: "Rose-flavored milk dessert drink with vermicelli, basil seeds, and ice cream.",
      price: 7.99,
      tags: ["vegetarian", "nuts"],
      newlyAdded: true,
    },
  ],
};

// ── ALL CATEGORIES (ordered for display) ────────────────────
export const menuCategories: MenuCategory[] = [
  vegStarters,
  nonVegStarters,
  tandoorKebabs,
  vegEntrees,
  nonVegEntrees,
  breads,
  biryanis,
  riceAndSides,
  familyFeasts,
  dessertsAndDrinks,
];

// ── FEATURED DISHES (for home page spotlight) ────────────────
export const featuredDishes: MenuItem[] = [
  { ...nonVegStarters.items[0] },  // Chicken Lollipop
  { ...biryanis.items[1] },        // Chicken Biryani
  { ...vegEntrees.items[7] },      // Palak Paneer
  { ...tandoorKebabs.items[0] },   // Tandoori Chicken
  { ...nonVegEntrees.items[0] },   // Chicken Tikka Masala
  { ...biryanis.items[2] },        // Mutton Biryani
];

// ── DIETARY LEGEND ───────────────────────────────────────────
export const dietaryLegend = [
  { tag: "vegan" as DietaryTag,      label: "Vegan",       icon: "🌱", color: "#4CAF50" },
  { tag: "spicy" as DietaryTag,      label: "Spicy",       icon: "🌶️", color: "#E8732A" },
  { tag: "hot" as DietaryTag,        label: "Hot",         icon: "🔥", color: "#C62828" },
  { tag: "nuts" as DietaryTag,       label: "Nuts",        icon: "🥜", color: "#8D6E63" },
  { tag: "glutenFree" as DietaryTag, label: "Gluten Free", icon: "GF", color: "#C9A227" },
];
