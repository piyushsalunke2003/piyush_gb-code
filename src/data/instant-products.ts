import type { Product, Category } from "@/types/product";

// ─── Types ────────────────────────────────────────────────────────────────────

export type SubCategory = {
  id: string;
  name: string;
  slug: string;
  image?: string;
  emoji?: string;
};

export type ParentCategory = {
  id: string;
  name: string;
  slug: string;
  emoji: string;
  color?: string;
  subCategories: SubCategory[];
};

export function getCollectionUuid(categoryId: string): string {
  return `collection_${categoryId.replace(/^pc-/, "")}`;
}

export function getCollectionHref(categoryId: string): string {
  return `/instant/dc/${getCollectionUuid(categoryId)}`;
}

export function getProductIdentifier(product: Product): string {
  if (product.productIdentifier !== undefined && product.productIdentifier !== null) {
    return String(product.productIdentifier);
  }

  return product.id;
}

export function getInstantProductHref(product: Product): string {
  return `/instant/products/${getProductIdentifier(product)}`;
}

// ─── All Parent Categories ────────────────────────────────────────────────────

export const PARENT_CATEGORIES: ParentCategory[] = [
  {
    id: "pc-veggies",
    name: "Vegetables & Fruits",
    slug: "vegetables-and-fruits",
    emoji: "🥦",
    subCategories: [
      { id: "sc-fresh-veg",    name: "Fresh Vegetables",          slug: "fresh-vegetables" },
      { id: "sc-fresh-fruit",  name: "Fresh Fruits",              slug: "fresh-fruits" },
      { id: "sc-exotics",      name: "Exotics",                   slug: "exotics" },
      { id: "sc-coriander",    name: "Coriander & Others",        slug: "coriander-and-others" },
      { id: "sc-sprouts",      name: "Freshly Cut & Sprouts",     slug: "freshly-cut-and-sprouts" },
      { id: "sc-organic-veg",  name: "Trusted Organics",          slug: "trusted-organics" },
      { id: "sc-seasonal",     name: "Seasonal",                  slug: "seasonal" },
      { id: "sc-frozen-veg",   name: "Frozen Veg",                slug: "frozen-veg" },
      { id: "sc-hydroponic",   name: "Hydroponic",                slug: "hydroponic" },
    ],
  },
  {
    id: "pc-atta",
    name: "Atta, Rice & Dal",
    slug: "atta-rice-dal",
    emoji: "🌾",
    subCategories: [
      { id: "sc-atta",         name: "Atta",                      slug: "atta" },
      { id: "sc-rice",         name: "Rice",                      slug: "rice" },
      { id: "sc-dal",          name: "Dal",                       slug: "dal" },
      { id: "sc-besan",        name: "Besan, Sooji & Maida",      slug: "besan-sooji-maida" },
      { id: "sc-rajma",        name: "Rajma, Chhole & Others",    slug: "rajma-chhole" },
      { id: "sc-millet",       name: "Millet & Other Flours",     slug: "millet-and-other-flours" },
      { id: "sc-poha",         name: "Poha, Daliya & Grains",     slug: "poha-daliya-grains" },
    ],
  },
  {
    id: "pc-oil",
    name: "Oil, Ghee & Masala",
    slug: "oil-ghee-masala",
    emoji: "🫙",
    subCategories: [
      { id: "sc-oil",          name: "Oil",                       slug: "oil" },
      { id: "sc-desi-ghee",    name: "Desi Ghee",                 slug: "desi-ghee" },
      { id: "sc-cow-ghee",     name: "Cow Ghee",                  slug: "cow-ghee" },
      { id: "sc-spices",       name: "Powdered Spices",           slug: "powdered-spices" },
      { id: "sc-nonveg-spice", name: "Non Veg Spices",            slug: "non-veg-spices" },
      { id: "sc-salt-sugar",   name: "Salt, Sugar & Jaggery",     slug: "salt-sugar-jaggery" },
      { id: "sc-whole-spice",  name: "Whole Spices",              slug: "whole-spices" },
      { id: "sc-gravy",        name: "Gravy Mixes & Pastes",      slug: "gravy-mixes-pastes" },
      { id: "sc-herbs",        name: "Herbs & Seasoning",         slug: "herbs-seasoning" },
    ],
  },
  {
    id: "pc-dairy",
    name: "Dairy, Bread & Eggs",
    slug: "dairy-bread-eggs",
    emoji: "🥛",
    subCategories: [
      { id: "sc-milk",         name: "Milk",                      slug: "milk" },
      { id: "sc-bread",        name: "Bread & Pav",               slug: "bread-and-pav" },
      { id: "sc-eggs",         name: "Eggs",                      slug: "eggs" },
      { id: "sc-curd",         name: "Curd & Yogurt",             slug: "curd-and-yogurt" },
      { id: "sc-cheese",       name: "Cheese & Butter",           slug: "cheese-and-butter" },
      { id: "sc-batter",       name: "Batter",                    slug: "batter" },
      { id: "sc-paneer",       name: "Paneer & Tofu",             slug: "paneer-and-tofu" },
      { id: "sc-lassi",        name: "Lassi & Milkshakes",        slug: "lassi-and-milkshakes" },
      { id: "sc-cream",        name: "Cream & Whitener",          slug: "cream-and-whitener" },
    ],
  },
  {
    id: "pc-bakery",
    name: "Bakery & Biscuits",
    slug: "bakery-biscuits",
    emoji: "🍪",
    subCategories: [
      { id: "sc-cookies",      name: "Cookies",                   slug: "cookies" },
      { id: "sc-cream-bisc",   name: "Cream Biscuits",            slug: "cream-biscuits" },
      { id: "sc-healthy-bis",  name: "Healthy & Digestive",       slug: "healthy-digestive" },
      { id: "sc-sweet-salty",  name: "Sweet & Salty",             slug: "sweet-salty" },
      { id: "sc-glucose",      name: "Glucose & Marie",           slug: "glucose-marie" },
      { id: "sc-rusk",         name: "Rusks & Wafers",            slug: "rusks-and-wafers" },
      { id: "sc-cakes-rolls",  name: "Cakes & Rolls",             slug: "cakes-and-rolls" },
      { id: "sc-baking-ing",   name: "Baking Ingredients",        slug: "baking-ingredients" },
    ],
  },
  {
    id: "pc-dry-fruits",
    name: "Dry Fruits & Cereals",
    slug: "dry-fruits-cereals",
    emoji: "🥜",
    subCategories: [
      { id: "sc-dry-fruits",   name: "Dry Fruits",                slug: "dry-fruits" },
      { id: "sc-cornflakes",   name: "Corn Flakes & Kids Cereals",slug: "cornflakes-kids-cereals" },
      { id: "sc-muesli",       name: "Muesli & Granola",          slug: "muesli-granola" },
      { id: "sc-oats",         name: "Oats & Daliya",             slug: "oats-daliya" },
      { id: "sc-dates",        name: "Dates",                     slug: "dates" },
      { id: "sc-seeds",        name: "Seeds",                     slug: "seeds" },
    ],
  },
  {
    id: "pc-chicken",
    name: "Chicken, Meat & Fish",
    slug: "chicken-meat-fish",
    emoji: "🍗",
    subCategories: [
      { id: "sc-chicken",      name: "Chicken",                   slug: "chicken" },
      { id: "sc-fresh-meat",   name: "Fresh Meat",                slug: "fresh-meat" },
      { id: "sc-fish",         name: "Fish & Seafood",            slug: "fish-seafood" },
      { id: "sc-mutton",       name: "Mutton",                    slug: "mutton" },
      { id: "sc-frz-nonveg",   name: "Frozen Non-Veg Snacks",     slug: "frozen-non-veg-snacks" },
      { id: "sc-sausage",      name: "Sausage, Salami & Ham",     slug: "sausage-salami-ham" },
      { id: "sc-eggs-meat",    name: "Eggs",                      slug: "eggs-meat" },
    ],
  },
  {
    id: "pc-chips",
    name: "Chips & Namkeen",
    slug: "chips-namkeen",
    emoji: "🍿",
    subCategories: [
      { id: "sc-chips",        name: "Chips & Wafers",            slug: "chips-and-wafers" },
      { id: "sc-bhujia",       name: "Bhujia & Mixtures",         slug: "bhujia-and-mixtures" },
      { id: "sc-namkeen",      name: "Namkeen Snacks",            slug: "namkeen-snacks" },
      { id: "sc-nachos",       name: "Nachos",                    slug: "nachos" },
      { id: "sc-healthy-snk",  name: "Healthy Snacks",            slug: "healthy-snacks" },
      { id: "sc-popcorn",      name: "Popcorn",                   slug: "popcorn" },
      { id: "sc-papad",        name: "Papad & Fryums",            slug: "papad-fryums" },
    ],
  },
  {
    id: "pc-sweets",
    name: "Sweets & Chocolates",
    slug: "sweets-chocolates",
    emoji: "🍫",
    subCategories: [
      { id: "sc-choc",         name: "Chocolates",                slug: "chocolates" },
      { id: "sc-choc-packs",   name: "Chocolate Packs",           slug: "chocolate-packs" },
      { id: "sc-choc-gifts",   name: "Chocolate Gift Pack",       slug: "chocolate-gift-pack" },
      { id: "sc-indian-swt",   name: "Indian Sweets",             slug: "indian-sweets" },
      { id: "sc-candies",      name: "Candies & Gum",             slug: "candies-and-gum" },
      { id: "sc-energy-bars",  name: "Energy Bars",               slug: "energy-bars" },
    ],
  },
  {
    id: "pc-drinks",
    name: "Drinks & Juices",
    slug: "drinks-and-juices",
    emoji: "🧃",
    subCategories: [
      { id: "sc-soft-drinks",  name: "Soft Drinks",               slug: "soft-drinks" },
      { id: "sc-fruit-juice",  name: "Fruit Juices",              slug: "fruit-juices" },
      { id: "sc-zero-sugar",   name: "Zero Sugar Drinks",         slug: "zero-sugar-drinks" },
      { id: "sc-energy-drk",   name: "Energy Drinks",             slug: "energy-drinks" },
      { id: "sc-water",        name: "Water & Ice Cubes",         slug: "water-and-ice" },
      { id: "sc-mango-drk",    name: "Mango Drinks",              slug: "mango-drinks" },
      { id: "sc-coconut",      name: "Coconut Water",             slug: "coconut-water" },
      { id: "sc-concentrates", name: "Concentrates & Syrups",     slug: "concentrates-syrups" },
    ],
  },
  {
    id: "pc-tea-coffee",
    name: "Tea, Coffee & Milk Drinks",
    slug: "tea-coffee",
    emoji: "☕",
    subCategories: [
      { id: "sc-tea",          name: "Tea",                       slug: "tea" },
      { id: "sc-coffee",       name: "Coffee",                    slug: "coffee" },
      { id: "sc-hot-choc",     name: "Hot Chocolate",             slug: "hot-chocolate" },
      { id: "sc-green-tea",    name: "Green Tea",                 slug: "green-tea" },
      { id: "sc-milk-drinks",  name: "Milk Drinks",               slug: "milk-drinks" },
      { id: "sc-cold-coffee",  name: "Cold Coffee & Ice Tea",     slug: "cold-coffee-ice-tea" },
      { id: "sc-herbal",       name: "Herbal Infusion",           slug: "herbal-infusion" },
    ],
  },
  {
    id: "pc-instant-food",
    name: "Instant Food",
    slug: "instant-food",
    emoji: "🍜",
    subCategories: [
      { id: "sc-noodles",      name: "Noodles",                   slug: "noodles" },
      { id: "sc-frz-veg-snk",  name: "Frozen Veg Snacks",         slug: "frozen-veg-snacks" },
      { id: "sc-pasta",        name: "Pasta",                     slug: "pasta" },
      { id: "sc-frz-nonveg2",  name: "Frozen Non-Veg Snacks",     slug: "frozen-non-veg-snacks-2" },
      { id: "sc-soup",         name: "Soup",                      slug: "soup" },
      { id: "sc-rte",          name: "Ready to Eat",              slug: "ready-to-eat" },
      { id: "sc-idli-dosa",    name: "Idli & Dosa Batter",        slug: "idli-dosa-batter" },
      { id: "sc-dessert-mix",  name: "Dessert & Cake Mixes",      slug: "dessert-cake-mixes" },
    ],
  },
  {
    id: "pc-sauces",
    name: "Sauces & Spreads",
    slug: "sauces-spreads",
    emoji: "🫙",
    subCategories: [
      { id: "sc-ketchup",      name: "Tomato Ketchup",            slug: "tomato-ketchup" },
      { id: "sc-jam",          name: "Jam & Spreads",             slug: "jam-spreads" },
      { id: "sc-mayo",         name: "Mayonnaise",                slug: "mayonnaise" },
      { id: "sc-chutney",      name: "Chutney & Pickle",          slug: "chutney-pickle" },
      { id: "sc-peanut-but",   name: "Peanut Butter",             slug: "peanut-butter" },
      { id: "sc-asian-sauce",  name: "Asian Sauces",              slug: "asian-sauces" },
      { id: "sc-honey",        name: "Chyawanprash & Honey",      slug: "chyawanprash-honey" },
      { id: "sc-cooking-sauce",name: "Cooking Sauces",            slug: "cooking-sauces" },
    ],
  },
  {
    id: "pc-icecream",
    name: "Ice Creams & More",
    slug: "ice-creams",
    emoji: "🍦",
    subCategories: [
      { id: "sc-tubs",         name: "Tubs",                      slug: "tubs" },
      { id: "sc-sticks",       name: "Sticks",                    slug: "sticks" },
      { id: "sc-cones",        name: "Cones",                     slug: "cones" },
      { id: "sc-cassata",      name: "Cassata & Sandwich",        slug: "cassata-sandwich" },
      { id: "sc-cups",         name: "Single Serve Cups",         slug: "single-serve-cups" },
      { id: "sc-guilt-free",   name: "Guilt-Free",                slug: "guilt-free" },
    ],
  },
  {
    id: "pc-bath",
    name: "Bath & Body",
    slug: "bath-body",
    emoji: "🧴",
    subCategories: [
      { id: "sc-soaps",        name: "Bathing Soaps",             slug: "bathing-soaps" },
      { id: "sc-shower-gel",   name: "Shower Gels & Scrubs",      slug: "shower-gels-scrubs" },
      { id: "sc-oral-care",    name: "Oral Care",                 slug: "oral-care" },
      { id: "sc-handwash",     name: "Handwash",                  slug: "handwash" },
      { id: "sc-fragrance",    name: "Fragrance & Talc",          slug: "fragrance-talc" },
      { id: "sc-body-lotion",  name: "Body Lotions & Oils",       slug: "body-lotions-oils" },
      { id: "sc-bath-acc",     name: "Bath Accessories",          slug: "bath-accessories" },
    ],
  },
  {
    id: "pc-hair",
    name: "Hair Care",
    slug: "hair-care",
    emoji: "💇",
    subCategories: [
      { id: "sc-shampoo",      name: "Shampoo",                   slug: "shampoo" },
      { id: "sc-conditioner",  name: "Conditioner",               slug: "conditioner" },
      { id: "sc-hair-colour",  name: "Hair Colour",               slug: "hair-colour" },
      { id: "sc-hair-oil",     name: "Hair Oil & Cream",          slug: "hair-oil-cream" },
      { id: "sc-hair-serum",   name: "Hair Serum",                slug: "hair-serum" },
      { id: "sc-hair-style",   name: "Hair Styling",              slug: "hair-styling" },
      { id: "sc-hair-acc",     name: "Hair Accessories",          slug: "hair-accessories" },
    ],
  },
  {
    id: "pc-skin",
    name: "Skin & Face",
    slug: "skin-face",
    emoji: "✨",
    subCategories: [
      { id: "sc-sunscreen",    name: "Sunscreen",                 slug: "sunscreen" },
      { id: "sc-face-clean",   name: "Face Cleaning",             slug: "face-cleaning" },
      { id: "sc-face-serum",   name: "Face Oil, Serum & Essence", slug: "face-oil-serum-essence" },
      { id: "sc-face-moist",   name: "Face Moisturisers",         slug: "face-moisturisers" },
      { id: "sc-lip-eye",      name: "Lip & Eye Care",            slug: "lip-eye-care" },
      { id: "sc-face-mask",    name: "Face Masks & Packs",        slug: "face-masks-packs" },
      { id: "sc-toner",        name: "Toners & Mists",            slug: "toners-mists" },
      { id: "sc-acne",         name: "Acne & Blackhead Fixers",   slug: "acne-blackhead" },
    ],
  },
  {
    id: "pc-health",
    name: "Health & Pharma",
    slug: "health-pharma",
    emoji: "💊",
    subCategories: [
      { id: "sc-fever",        name: "Fever & Pain Relief",       slug: "fever-pain-relief" },
      { id: "sc-cough-cold",   name: "Cough, Cold & Flu",         slug: "cough-cold-flu" },
      { id: "sc-masks",        name: "Masks & Sanitizers",        slug: "masks-sanitizers" },
      { id: "sc-digestion",    name: "Stomach & Digestive",       slug: "stomach-digestive" },
      { id: "sc-protein",      name: "Protein Supplements",       slug: "protein-supplements" },
      { id: "sc-vitamins",     name: "Vitamins & Supplements",    slug: "vitamins-supplements" },
      { id: "sc-bandaid",      name: "Bandaid & Wound Care",      slug: "bandaid-wound-care" },
      { id: "sc-eye-ear",      name: "Eye & Ear Care",            slug: "eye-ear-care" },
      { id: "sc-diabetes",     name: "Diabetes Medicines",        slug: "diabetes-medicines" },
    ],
  },
];

// ─── Flat INSTANT_CATEGORIES — derived from PARENT_CATEGORIES ─────────────────
// Single source of truth. Used by CategorySidebar and ProductRow on /instant.

export const INSTANT_CATEGORIES: Category[] = PARENT_CATEGORIES.map((pc) => ({
  id: pc.id,
  name: pc.name,
  slug: pc.slug,
  collectionUuid: getCollectionUuid(pc.id),
  image: undefined,
}));

// ─── Seller ───────────────────────────────────────────────────────────────────

const seller = { id: "gb-instant", name: "GlobalBaniya Instant" };

function p(
  id: string, name: string, slug: string, desc: string,
  price: number, comparePrice: number | undefined, catId: string,
  image: string, rating: number, reviewCount: number,
  inStock = true, tags?: string[]
): Product {
  return {
    id,
    name, slug, description: desc, price, comparePrice, currency: "INR",
    images: [image],
    category: INSTANT_CATEGORIES.find((c) => c.id === catId)!,
    rating, reviewCount, inStock, seller, tags,
  };
}

// ─── Products ─────────────────────────────────────────────────────────────────

export const INSTANT_PRODUCTS: Product[] = [
  // Vegetables & Fruits
  p("p-001", "Bananas (6 pcs)",      "bananas-6pcs",        "6 pcs, Robusta",      40,  45,        "pc-veggies",     "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&q=80", 4.5, 320, true, ["bestseller"]),
  p("p-002", "Onions",               "onions-1kg",          "1 kg",                35,  42,        "pc-veggies",     "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=300&q=80", 4.3, 280),
  p("p-003", "Tomatoes (Hybrid)",    "tomatoes-500g",       "500 g",               24,  30,        "pc-veggies",     "https://images.unsplash.com/photo-1582284540020-8acbe03f4924?q=80&w=735", 4.2, 195),
  p("p-004", "Green Apple",          "green-apple-4pcs",    "4 pcs, Imported",     180, 220,       "pc-veggies",     "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&q=80", 4.6, 150),
  p("p-005", "Potato",               "potato-1kg",          "1 kg",                30,  undefined, "pc-veggies",     "https://images.unsplash.com/photo-1590165482129-1b8b27698780?w=300&q=80", 4.4, 410),
  p("p-006", "Capsicum (Green)",     "capsicum-250g",       "250 g",               22,  28,        "pc-veggies",     "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300&q=80", 4.1, 88),
  // Dairy, Bread & Eggs
  p("p-007", "Amul Taaza Milk",      "amul-taaza-500ml",    "500 ml, Toned",       27,  30,        "pc-dairy",       "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&q=80", 4.7, 520, true, ["bestseller"]),
  p("p-008", "Britannia Bread",      "britannia-bread",     "400 g, White",        45,  undefined, "pc-dairy",       "https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=300&q=80", 4.3, 310),
  p("p-009", "Amul Butter",          "amul-butter-100g",    "100 g",               56,  60,        "pc-dairy",       "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&q=80", 4.8, 680),
  p("p-010", "Mother Dairy Curd",    "md-curd-400g",        "400 g",               35,  40,        "pc-dairy",       "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&q=80", 4.4, 220),
  p("p-011", "Amul Cheese Slices",   "amul-cheese-5pcs",    "5 slices, 100 g",     85,  95,        "pc-dairy",       "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300&q=80", 4.5, 175),
  p("p-012", "Farm Eggs",            "farm-eggs-6pcs",      "6 pcs, White",        48,  55,        "pc-dairy",       "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&q=80", 4.6, 390),
  // Chips & Namkeen
  p("p-013", "Lays Classic Salted",  "lays-classic-52g",    "52 g",                20,  undefined, "pc-chips",       "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&q=80", 4.4, 450, true, ["bestseller"]),
  p("p-014", "Kurkure Masala Munch", "kurkure-90g",         "90 g",                20,  undefined, "pc-chips",       "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=300&q=80", 4.3, 380),
  p("p-015", "Haldiram's Bhujia",    "haldirams-200g",      "200 g",               65,  75,        "pc-chips",       "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=300&q=80", 4.5, 290),
  p("p-016", "Maggi Noodles ×4",     "maggi-4pack",         "4 × 70 g",            56,  60,        "pc-chips",       "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300&q=80", 4.7, 810),
  p("p-017", "Cadbury Dairy Milk",   "cdm-50g",             "50 g, Silk",          80,  85,        "pc-chips",       "https://images.unsplash.com/photo-1575377427642-087cf684f29d?w=300&q=80", 4.8, 620),
  p("p-018", "Parle-G Biscuits",     "parle-g-250g",        "250 g",               25,  30,        "pc-chips",       "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&q=80", 4.6, 950),
  // Drinks & Juices
  p("p-019", "Coca-Cola",            "coca-cola-750ml",     "750 ml",              40,  45,        "pc-drinks",      "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=300&q=80", 4.5, 380, true, ["bestseller"]),
  p("p-020", "Real Mango Juice",     "real-mango-1l",       "1 L",                 99,  110,       "pc-drinks",      "https://images.unsplash.com/photo-1546173159-315724a31696?w=300&q=80", 4.4, 250),
  p("p-021", "Paper Boat Aamras",    "paper-boat-200ml",    "200 ml",              30,  undefined, "pc-drinks",      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300&q=80", 4.6, 180),
  p("p-022", "Bisleri Water",        "bisleri-1l",          "1 L",                 20,  undefined, "pc-drinks",      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&q=80", 4.2, 520),
  p("p-023", "Tropicana Orange",     "tropicana-1l",        "1 L, No Pulp",        110, 125,       "pc-drinks",      "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&q=80", 4.5, 210),
  p("p-024", "Red Bull Energy",      "red-bull-250ml",      "250 ml",              115, 125,       "pc-drinks",      "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=300&q=80", 4.3, 160),
  // Bakery & Biscuits
  p("p-025", "Britannia Good Day",   "good-day-250g",       "250 g, Butter",       40,  45,        "pc-bakery",      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&q=80", 4.4, 340, true, ["bestseller"]),
  p("p-026", "Hide & Seek Choco",    "hide-seek-120g",      "120 g",               30,  35,        "pc-bakery",      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&q=80", 4.5, 280),
  p("p-027", "Milano Cookies",       "milano-150g",         "150 g, Dark Choco",   99,  120,       "pc-bakery",      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&q=80", 4.7, 165),
  p("p-028", "Rusk (Suji)",          "rusk-300g",           "300 g",               40,  undefined, "pc-bakery",      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&q=80", 4.3, 190),
  p("p-029", "Pav (Pack of 8)",      "pav-8pcs",            "8 pcs",               35,  40,        "pc-bakery",      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&q=80", 4.2, 120),
  p("p-030", "Oreo Chocolate",       "oreo-120g",           "120 g",               30,  35,        "pc-bakery",      "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=300&q=80", 4.6, 520),
  // Ice Creams & More
  p("p-031", "Amul Vanilla Cup",     "amul-vanilla-100ml",  "100 ml",              30,  35,        "pc-icecream",    "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=300&q=80", 4.5, 410, true, ["bestseller"]),
  p("p-032", "Frozen Green Peas",    "frz-peas-500g",       "500 g",               75,  85,        "pc-icecream",    "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300&q=80", 4.3, 180),
  p("p-033", "Magnum Classic Bar",   "magnum-80ml",         "80 ml",               90,  99,        "pc-icecream",    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300&q=80", 4.7, 230),
  p("p-034", "Frozen Sweet Corn",    "frz-corn-500g",       "500 g",               80,  90,        "pc-icecream",    "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=300&q=80", 4.4, 140),
  p("p-035", "Kwality Walls Feast",  "kw-feast-65ml",       "65 ml, Mango",        25,  30,        "pc-icecream",    "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=300&q=80", 4.6, 350),
  p("p-036", "McCain French Fries",  "mccain-450g",         "450 g",               145, 165,       "pc-icecream",    "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=300&q=80", 4.5, 260),
  // Bath & Body
  p("p-037", "Dove Soap",            "dove-soap-100g",      "100 g, Cream Bar",    48,  55,        "pc-bath",        "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=300&q=80", 4.6, 480, true, ["bestseller"]),
  p("p-038", "Head & Shoulders",     "h-and-s-180ml",       "180 ml",              165, 190,       "pc-bath",        "https://images.unsplash.com/photo-1585232004423-244e0e6904e3?w=300&q=80", 4.5, 320),
  p("p-039", "Colgate MaxFresh",     "colgate-150g",        "150 g",               95,  110,       "pc-bath",        "https://images.unsplash.com/photo-1559650656-5d1d361ad10e?w=300&q=80", 4.4, 270),
  p("p-040", "Dettol Handwash",      "dettol-200ml",        "200 ml",              55,  65,        "pc-bath",        "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=300&q=80", 4.3, 210),
  p("p-041", "Nivea Body Lotion",    "nivea-200ml",         "200 ml",              199, 225,       "pc-bath",        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=300&q=80", 4.5, 175),
  p("p-042", "Gillette Guard Razor", "gillette-guard",      "1 pc + 1 cartridge",  45,  55,        "pc-bath",        "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=300&q=80", 4.2, 130),
  // Health & Pharma
  p("p-043", "Dolo 650",             "dolo-650",            "15 tablets",          35,  undefined, "pc-health",      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80", 4.8, 890, true, ["bestseller"]),
  p("p-044", "Vicks VapoRub",        "vicks-50g",           "50 g",                110, 125,       "pc-health",      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80", 4.6, 540),
  p("p-045", "Ensure Vanilla",       "ensure-400g",         "400 g",               680, 750,       "pc-health",      "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=300&q=80", 4.5, 210),
  p("p-046", "Band-Aid Classic",     "bandaid-10pcs",       "10 strips",           45,  55,        "pc-health",      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80", 4.4, 320),
  p("p-047", "Hajmola Regular",      "hajmola-regular",     "120 tablets",         30,  undefined, "pc-health",      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80", 4.3, 450),
  p("p-048", "Centrum Multivitamin", "centrum-30tabs",      "30 tablets",          345, 380,       "pc-health",      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80", 4.5, 175),
];

// ─── Promo Banners ────────────────────────────────────────────────────────────

export type PromoBanner = {
  id: string;
  title: string;
  subtitle: string;
  bgGradient: string;
  textColor: string;
  ctaText: string;
  ctaHref: string;
};

export const PROMOTIONAL_BANNERS: PromoBanner[] = [
  { id: "promo-1", title: "Fruits & Veggies Fest",  subtitle: "Upto 40% off on fresh produce",       bgGradient: "from-green-500 to-emerald-600", textColor: "text-white", ctaText: "Shop Now",      ctaHref: getCollectionHref("pc-veggies") },
  { id: "promo-2", title: "Dairy Deals",             subtitle: "Milk, Butter, Cheese at best prices", bgGradient: "from-blue-500 to-sky-600",      textColor: "text-white", ctaText: "Explore",       ctaHref: getCollectionHref("pc-dairy") },
  { id: "promo-3", title: "Munchies Mania",          subtitle: "Buy 2 Get 1 Free on snacks",          bgGradient: "from-amber-500 to-orange-600",  textColor: "text-white", ctaText: "Grab Now",      ctaHref: getCollectionHref("pc-chips") },
  { id: "promo-4", title: "Summer Coolers",          subtitle: "Cold drinks & juices starting ₹20",  bgGradient: "from-cyan-500 to-teal-600",     textColor: "text-white", ctaText: "Beat the Heat", ctaHref: getCollectionHref("pc-drinks") },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getProductsByCategory(categoryId: string): Product[] {
  return INSTANT_PRODUCTS.filter((p) => p.category.id === categoryId);
}

export function getCategoryByCollectionUuid(
  collectionUuid: string
): Category | undefined {
  return INSTANT_CATEGORIES.find(
    (category) =>
      category.collectionUuid === collectionUuid ||
      category.id === collectionUuid ||
      category.slug === collectionUuid
  );
}

export function getProductsByCollectionUuid(collectionUuid: string): Product[] {
  const category = getCategoryByCollectionUuid(collectionUuid);
  return category ? getProductsByCategory(category.id) : [];
}

export function getProductByIdentifier(productId: string): Product | undefined {
  return INSTANT_PRODUCTS.find(
    (product) =>
      String(getProductIdentifier(product)) === productId ||
      product.id === productId
  );
}
