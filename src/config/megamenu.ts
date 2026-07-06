export type MegaMenuLink = {
  name: string;
  href: string;
};

export type MegaMenuColumn = {
  title: string;
  links: MegaMenuLink[];
};

export type MegaMenuBanner = {
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  gradient: string;
};

export type MegaMenuData = {
  columns: MegaMenuColumn[];
  banner: MegaMenuBanner;
};

export const megaMenuData: Record<string, MegaMenuData> = {
  all: {
    columns: [
      {
        title: "Shop",
        links: [
          { name: "Electronics", href: "/bazaar/electronics" },
          { name: "Fashion", href: "/bazaar/fashion" },
          { name: "Home & Kitchen", href: "/bazaar/home-kitchen" },
          { name: "Beauty & Health", href: "/bazaar/beauty" },
          { name: "Sports & Fitness", href: "/bazaar/sports" },
          { name: "Books & Stationery", href: "/bazaar/books" },
        ],
      },
      {
        title: "Daily Needs",
        links: [
          { name: "Fruits & Vegetables", href: "/instant/fruits-vegetables" },
          { name: "Dairy & Bread", href: "/instant/dairy-bread" },
          { name: "Snacks & Beverages", href: "/instant/snacks-beverages" },
          { name: "Personal Care", href: "/instant/personal-care" },
          { name: "Household", href: "/instant/household" },
          { name: "Baby & Pet Care", href: "/instant/baby-pet-care" },
        ],
      },
      {
        title: "Food & Dining",
        links: [
          { name: "North Indian", href: "/food/north-indian" },
          { name: "South Indian", href: "/food/south-indian" },
          { name: "Chinese & Italian", href: "/food/chinese-italian" },
          { name: "Street Food", href: "/food/street-food" },
          { name: "Desserts & Bakery", href: "/food/desserts" },
          { name: "Healthy Food", href: "/food/healthy" },
        ],
      },
      {
        title: "Services & More",
        links: [
          { name: "Home Repairs", href: "/services/home-repairs" },
          { name: "Cleaning", href: "/services/cleaning" },
          { name: "Salon at Home", href: "/services/salon" },
          { name: "Send Money", href: "/erupee/transfer" },
          { name: "Pay Bills", href: "/erupee/bills" },
          { name: "Become a Seller", href: "/become-a-seller" },
        ],
      },
    ],
    banner: {
      title: "New to GlobalBaniya?",
      subtitle: "Get ₹200 off your first order. Shop, eat, book — all in one app.",
      cta: "Claim Offer",
      href: "/signup",
      gradient: "from-green-600 to-emerald-700",
    },
  },

  bazaar: {
    columns: [
      {
        title: "Electronics",
        links: [
          { name: "Mobiles & Tablets", href: "/bazaar/mobiles-tablets" },
          { name: "Laptops & PCs", href: "/bazaar/laptops" },
          { name: "TVs & Audio", href: "/bazaar/tvs-audio" },
          { name: "Cameras & Drones", href: "/bazaar/cameras" },
          { name: "Accessories", href: "/bazaar/accessories" },
          { name: "Gaming", href: "/bazaar/gaming" },
        ],
      },
      {
        title: "Fashion",
        links: [
          { name: "Men's Clothing", href: "/bazaar/mens-clothing" },
          { name: "Women's Clothing", href: "/bazaar/womens-clothing" },
          { name: "Kids' Wear", href: "/bazaar/kids-wear" },
          { name: "Footwear", href: "/bazaar/footwear" },
          { name: "Watches & Jewellery", href: "/bazaar/watches-jewellery" },
          { name: "Bags & Luggage", href: "/bazaar/bags-luggage" },
        ],
      },
      {
        title: "Home & Living",
        links: [
          { name: "Furniture", href: "/bazaar/furniture" },
          { name: "Kitchen Appliances", href: "/bazaar/kitchen-appliances" },
          { name: "Home Decor", href: "/bazaar/home-decor" },
          { name: "Bedding & Bath", href: "/bazaar/bedding" },
          { name: "Storage & Organisation", href: "/bazaar/storage" },
          { name: "Lighting", href: "/bazaar/lighting" },
        ],
      },
      {
        title: "More",
        links: [
          { name: "Beauty & Health", href: "/bazaar/beauty" },
          { name: "Sports & Fitness", href: "/bazaar/sports" },
          { name: "Books & Stationery", href: "/bazaar/books" },
          { name: "Toys & Baby", href: "/bazaar/toys" },
          { name: "Automotive", href: "/bazaar/automotive" },
          { name: "Grocery & Staples", href: "/bazaar/grocery" },
        ],
      },
    ],
    banner: {
      title: "Bazaar Deals",
      subtitle: "Up to 80% off across all categories. Free shipping on orders above ₹499.",
      cta: "Shop Deals",
      href: "/bazaar",
      gradient: "from-blue-600 to-indigo-800",
    },
  },

  instant: {
    columns: [
      {
        title: "Fresh",
        links: [
          { name: "Fruits", href: "/instant/fruits" },
          { name: "Vegetables", href: "/instant/vegetables" },
          { name: "Exotic Fruits", href: "/instant/exotic-fruits" },
          { name: "Herbs & Sprouts", href: "/instant/herbs" },
          { name: "Dairy & Bread", href: "/instant/dairy-bread" },
          { name: "Eggs & Meat", href: "/instant/eggs-meat" },
        ],
      },
      {
        title: "Kitchen Essentials",
        links: [
          { name: "Atta, Rice & Dal", href: "/instant/atta-rice-dal" },
          { name: "Oil & Ghee", href: "/instant/oil-ghee" },
          { name: "Spices & Masala", href: "/instant/spices" },
          { name: "Salt, Sugar & Jaggery", href: "/instant/salt-sugar" },
          { name: "Dry Fruits & Nuts", href: "/instant/dry-fruits" },
          { name: "Sauces & Spreads", href: "/instant/sauces" },
        ],
      },
      {
        title: "Snacks & Drinks",
        links: [
          { name: "Chips & Namkeen", href: "/instant/chips-namkeen" },
          { name: "Biscuits & Cookies", href: "/instant/biscuits" },
          { name: "Chocolates & Sweets", href: "/instant/chocolates" },
          { name: "Tea & Coffee", href: "/instant/tea-coffee" },
          { name: "Cold Drinks & Juices", href: "/instant/cold-drinks" },
          { name: "Health Drinks", href: "/instant/health-drinks" },
        ],
      },
      {
        title: "Personal & Home",
        links: [
          { name: "Shampoo & Soap", href: "/instant/shampoo-soap" },
          { name: "Oral Care", href: "/instant/oral-care" },
          { name: "Detergent & Cleaning", href: "/instant/cleaning" },
          { name: "Tissues & Disposables", href: "/instant/tissues" },
          { name: "Baby Care", href: "/instant/baby-care" },
          { name: "Pet Food & Care", href: "/instant/pet-care" },
        ],
      },
    ],
    banner: {
      title: "10-Minute Delivery",
      subtitle: "Fresh groceries and daily essentials at your door. Freshness guaranteed.",
      cta: "Order Now",
      href: "/instant",
      gradient: "from-amber-500 to-orange-700",
    },
  },

  food: {
    columns: [
      {
        title: "By Cuisine",
        links: [
          { name: "North Indian", href: "/food/north-indian" },
          { name: "South Indian", href: "/food/south-indian" },
          { name: "Chinese", href: "/food/chinese" },
          { name: "Mughlai", href: "/food/mughlai" },
          { name: "Italian", href: "/food/italian" },
          { name: "Street Food", href: "/food/street-food" },
        ],
      },
      {
        title: "Popular Dishes",
        links: [
          { name: "Biryani", href: "/food/biryani" },
          { name: "Butter Chicken", href: "/food/butter-chicken" },
          { name: "Pizza", href: "/food/pizza" },
          { name: "Dosa & Idli", href: "/food/dosa-idli" },
          { name: "Burgers & Wraps", href: "/food/burgers" },
          { name: "Momos & Rolls", href: "/food/momos-rolls" },
        ],
      },
      {
        title: "By Meal",
        links: [
          { name: "Breakfast", href: "/food/breakfast" },
          { name: "Lunch Combos", href: "/food/lunch" },
          { name: "Dinner", href: "/food/dinner" },
          { name: "Snacks & Chai", href: "/food/snacks" },
          { name: "Late Night", href: "/food/late-night" },
          { name: "Healthy Bowls", href: "/food/healthy" },
        ],
      },
      {
        title: "More",
        links: [
          { name: "Desserts & Ice Cream", href: "/food/desserts" },
          { name: "Pure Veg Only", href: "/food/veg" },
          { name: "Newly Opened", href: "/food/new" },
          { name: "Top Rated Near You", href: "/food/top-rated" },
          { name: "Free Delivery", href: "/food/free-delivery" },
          { name: "Party Orders", href: "/food/party" },
        ],
      },
    ],
    banner: {
      title: "Hungry?",
      subtitle: "₹125 off your first food order. 50K+ restaurants, 30-min avg delivery.",
      cta: "Order Food",
      href: "/food",
      gradient: "from-orange-500 to-red-700",
    },
  },

  services: {
    columns: [
      {
        title: "Home Repairs",
        links: [
          { name: "Plumber", href: "/services/plumber" },
          { name: "Electrician", href: "/services/electrician" },
          { name: "Carpenter", href: "/services/carpenter" },
          { name: "Painter", href: "/services/painter" },
          { name: "AC Repair", href: "/services/ac-repair" },
          { name: "Appliance Repair", href: "/services/appliance-repair" },
        ],
      },
      {
        title: "Cleaning",
        links: [
          { name: "Full Home Cleaning", href: "/services/home-cleaning" },
          { name: "Bathroom Deep Clean", href: "/services/bathroom-clean" },
          { name: "Kitchen Cleaning", href: "/services/kitchen-clean" },
          { name: "Sofa & Carpet Clean", href: "/services/sofa-carpet" },
          { name: "Pest Control", href: "/services/pest-control" },
          { name: "Car Wash & Detailing", href: "/services/car-wash" },
        ],
      },
      {
        title: "Personal",
        links: [
          { name: "Salon at Home (Women)", href: "/services/salon-women" },
          { name: "Grooming (Men)", href: "/services/grooming-men" },
          { name: "Spa & Massage", href: "/services/spa" },
          { name: "Yoga Instructor", href: "/services/yoga" },
          { name: "Physiotherapy", href: "/services/physiotherapy" },
          { name: "Dietitian", href: "/services/dietitian" },
        ],
      },
      {
        title: "Professional",
        links: [
          { name: "Tutor & Coaching", href: "/services/tutor" },
          { name: "Graphic Designer", href: "/services/graphic-designer" },
          { name: "Web Developer", href: "/services/web-developer" },
          { name: "Interior Designer", href: "/services/interior-designer" },
          { name: "Photographer", href: "/services/photographer" },
          { name: "CA & Tax Filing", href: "/services/ca-tax" },
        ],
      },
    ],
    banner: {
      title: "Verified Experts",
      subtitle: "10,000+ professionals. Background verified. Starting at just ₹149.",
      cta: "Book a Service",
      href: "/services",
      gradient: "from-purple-600 to-indigo-800",
    },
  },

  erupee: {
    columns: [
      {
        title: "Pay & Transfer",
        links: [
          { name: "Scan & Pay (QR)", href: "/erupee/scan-pay" },
          { name: "Send to Contact", href: "/erupee/send" },
          { name: "Bank Transfer", href: "/erupee/bank-transfer" },
          { name: "Request Money", href: "/erupee/request" },
          { name: "Split Bills", href: "/erupee/split" },
          { name: "International Transfer", href: "/erupee/international" },
        ],
      },
      {
        title: "Bills & Recharge",
        links: [
          { name: "Electricity Bill", href: "/erupee/electricity" },
          { name: "Water & Gas Bill", href: "/erupee/water-gas" },
          { name: "Mobile Recharge", href: "/erupee/mobile-recharge" },
          { name: "DTH Recharge", href: "/erupee/dth" },
          { name: "Broadband & WiFi", href: "/erupee/broadband" },
          { name: "Insurance Premium", href: "/erupee/insurance" },
        ],
      },
      {
        title: "Rewards & More",
        links: [
          { name: "Cashback Offers", href: "/erupee/cashback" },
          { name: "Loyalty Points", href: "/erupee/loyalty" },
          { name: "Referral Bonus", href: "/erupee/referral" },
          { name: "Scratch & Win", href: "/erupee/scratch-win" },
          { name: "Buy Now Pay Later", href: "/erupee/bnpl" },
          { name: "Gift Cards", href: "/erupee/gift-cards" },
        ],
      },
    ],
    banner: {
      title: "5% Cashback",
      subtitle: "On every payment across GlobalBaniya. 1Cr+ users trust e-₹ wallet.",
      cta: "Open Wallet",
      href: "/erupee",
      gradient: "from-emerald-500 to-green-800",
    },
  },

  "become-a-seller": {
    columns: [
      {
        title: "Get Started",
        links: [
          { name: "Register as Seller", href: "/become-a-seller/register" },
          { name: "List Your Products", href: "/become-a-seller/list-products" },
          { name: "Set Up Your Store", href: "/become-a-seller/setup-store" },
          { name: "Pricing & Commission", href: "/become-a-seller/pricing" },
          { name: "Seller Guidelines", href: "/become-a-seller/guidelines" },
          { name: "Download Seller App", href: "/become-a-seller/app" },
        ],
      },
      {
        title: "Seller Tools",
        links: [
          { name: "Seller Dashboard", href: "/become-a-seller/dashboard" },
          { name: "Inventory Management", href: "/become-a-seller/inventory" },
          { name: "Order Management", href: "/become-a-seller/orders" },
          { name: "Analytics & Reports", href: "/become-a-seller/analytics" },
          { name: "Payment & Settlements", href: "/become-a-seller/payments" },
          { name: "Return Management", href: "/become-a-seller/returns" },
        ],
      },
      {
        title: "Grow",
        links: [
          { name: "Advertise Products", href: "/become-a-seller/advertise" },
          { name: "Featured Listings", href: "/become-a-seller/featured" },
          { name: "Seller Promotions", href: "/become-a-seller/promotions" },
          { name: "GlobalBaniya Fulfilled", href: "/become-a-seller/fulfilled" },
          { name: "Seller Community", href: "/become-a-seller/community" },
          { name: "Success Stories", href: "/become-a-seller/stories" },
        ],
      },
    ],
    banner: {
      title: "0% Commission",
      subtitle: "For the first 3 months. 3L+ sellers already growing with us. Next-day payouts.",
      cta: "Start Selling",
      href: "/become-a-seller",
      gradient: "from-rose-500 to-pink-800",
    },
  },
};
