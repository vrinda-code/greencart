/* ===========================================================
   GreenCart — product & vendor data
   Edit this file to add your own products or vendors.
   =========================================================== */

const CATEGORIES = ["Produce", "Home", "Personal Care", "Crafts"];

const PRODUCTS = [
  {
    id: "p1",
    name: "Reusable Beeswax Wraps",
    vendor: "Meadow & Co.",
    category: "Home",
    price: 350,
    icon: "leaf",
    desc: "A 3-pack of organic cotton wraps coated in beeswax — a plastic-free swap for cling film.",
  },
  {
    id: "p2",
    name: "Organic Heirloom Tomatoes",
    vendor: "Sunroot Farms",
    category: "Produce",
    price: 60,
    icon: "sprout",
    desc: "1kg of vine-ripened heirloom tomatoes, picked this week from a family-run plot.",
  },
  {
    id: "p3",
    name: "Handwoven Jute Tote Bag",
    vendor: "Weaver's Nest",
    category: "Crafts",
    price: 450,
    icon: "basket",
    desc: "Hand-loomed jute tote, reinforced stitching, built to replace a decade of plastic bags.",
  },
  {
    id: "p4",
    name: "Cold-Pressed Neem Soap",
    vendor: "Earthskin Naturals",
    category: "Personal Care",
    price: 150,
    icon: "droplet",
    desc: "Small-batch neem and coconut oil soap, cold-pressed to keep every nutrient intact.",
  },
  {
    id: "p5",
    name: "Clay Water Filter Pot",
    vendor: "Terra Clayworks",
    category: "Home",
    price: 1200,
    icon: "leaf",
    desc: "Hand-thrown terracotta filter pot that naturally cools and purifies drinking water.",
  },
  {
    id: "p6",
    name: "Millet Granola Mix",
    vendor: "Sunroot Farms",
    category: "Produce",
    price: 220,
    icon: "sprout",
    desc: "500g of roasted millet, jaggery, and nuts — a whole-grain breakfast with no refined sugar.",
  },
  {
    id: "p7",
    name: "Bamboo Toothbrush Set",
    vendor: "Earthskin Naturals",
    category: "Personal Care",
    price: 180,
    icon: "droplet",
    desc: "A 4-pack of biodegradable bamboo toothbrushes with soft, BPA-free bristles.",
  },
  {
    id: "p8",
    name: "Upcycled Cotton Table Runner",
    vendor: "Weaver's Nest",
    category: "Crafts",
    price: 650,
    icon: "basket",
    desc: "Woven from reclaimed cotton scraps — every runner carries a slightly different pattern.",
  },
];

const VENDORS = {
  "Sunroot Farms": {
    tagline: "Family-run organic produce, three generations in the making",
    location: "Kolar District, Karnataka",
    about:
      "Sunroot Farms has grown organic vegetables and grains on the same six acres since 1988. The family switched to fully organic methods in 2005 and now supplies produce to weekly markets across the district, with GreenCart as their first online storefront.",
    badges: ["Verified Local Vendor", "Organic Certified"],
  },
  "Meadow & Co.": {
    tagline: "Small-batch, zero-waste home goods",
    location: "Nashik, Maharashtra",
    about:
      "Meadow & Co. is a two-person workshop making reusable alternatives to everyday plastic — beeswax wraps, cloth produce bags, and compostable sponges. Every batch is hand-cut and stitched in their home studio.",
    badges: ["Verified Local Vendor", "Zero-Waste Maker"],
  },
  "Weaver's Nest": {
    tagline: "Handloom textiles from a 12-artisan cooperative",
    location: "Bhuj, Gujarat",
    about:
      "Weaver's Nest is a cooperative of twelve local weavers preserving traditional handloom techniques. Every tote, runner, and rug is woven to order, and a share of every sale goes back into the cooperative's shared equipment fund.",
    badges: ["Verified Local Vendor", "Artisan Cooperative"],
  },
  "Earthskin Naturals": {
    tagline: "Cold-pressed skincare made with regional ingredients",
    location: "Coimbatore, Tamil Nadu",
    about:
      "Earthskin Naturals cold-presses soaps and balms using neem, coconut, and shea sourced from farms within 100km of their workshop. No synthetic fragrance, no palm oil, and no plastic packaging.",
    badges: ["Verified Local Vendor", "Organic Certified"],
  },
  "Terra Clayworks": {
    tagline: "Traditional hand-thrown clay homeware",
    location: "Khanapur, Karnataka",
    about:
      "Terra Clayworks is run by a third-generation potter keeping traditional clay-throwing techniques alive. Their water filter pots and storage jars are fired in a wood-burning kiln, the same way his grandfather did.",
    badges: ["Verified Local Vendor", "Traditional Craft"],
  },
};

function getVendorProducts(vendorName) {
  return PRODUCTS.filter((p) => p.vendor === vendorName);
}
