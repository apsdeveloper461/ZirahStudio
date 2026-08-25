export type Product = {
  id: string;
  uuid?: string;
  name: string;
  category: string;
  categories?: string[];
  categorySlug?: string;
  parentCategory?: string;
  parentCategorySlug?: string;
  price: number;
  rating: number;
  reviews: number;
  sold: number;
  image: string;
  gallery: string[];
  videos?: string[];
  colors: { name: string; value: string }[];
  sizes: string[];
  sizeBands?: string[];
  sizeLetters?: string[];
  features: string[];
  highlights: string[];
  description: string;
  details: string[];
  fabricCare: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  onSale?: boolean;
  salePrice?: number;
  packQty?: number;
  packDisplay?: "unit" | "pack";
  reviewList?: { name: string; rating: number; comment: string; images?: string[]; created_at?: string }[];
  viewing?: number;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Lace Elegance Bra",
    category: "Bras",
    price: 2499,
    rating: 5,
    reviews: 32,
    sold: 1256,
    image: "/home/product-bra-1.png",
    gallery: [
      "/home/product-bra-1.png",
      "/home/category-bras.png",
      "/home/hero-slide-2.png",
      "/home/product-set-1.png",
    ],
    colors: [
      { name: "Dusty Pink", value: "#ea0066" },
      { name: "Black", value: "#1a1a1a" },
      { name: "Blush", value: "#f5d0c5" },
    ],
    sizes: ["32B", "34B", "36B", "38B", "32C"],
    features: ["Padded", "Lace", "Underwire"],
    highlights: [
      "Padded Support",
      "Adjustable Straps",
      "Hook & Eye Closure",
      "Breathable Fabric",
    ],
    description:
      "Soft lace cups with gentle support — made to feel light, pretty, and comfortable from morning to night.",
    details: [
      "Padded underwire cups for soft shape",
      "Adjustable straps for a custom fit",
      "Hook & eye back closure",
      "Breathable stretch lace fabric",
      "Discreet everyday silhouette",
    ],
    fabricCare: [
      "Hand wash cold recommended",
      "Do not bleach",
      "Lay flat to dry",
      "Avoid tumble dry",
    ],
    isNew: true,
    isBestSeller: true,
  },
  {
    id: "2",
    name: "Soft Cotton Brief",
    category: "Panties",
    price: 999,
    onSale: true,
    salePrice: 799,
    rating: 5,
    reviews: 96,
    sold: 2104,
    image: "/home/product-panty-1.png",
    gallery: [
      "/home/product-panty-1.png",
      "/home/category-panties.png",
      "/home/product-set-1.png",
      "/home/hero-slide-1.png",
    ],
    colors: [
      { name: "Blush", value: "#f5d0c5" },
      { name: "Magenta", value: "#ea0066" },
      { name: "White", value: "#ffffff" },
    ],
    sizes: ["XS", "S", "M", "L"],
    features: ["Seamless", "Cotton"],
    highlights: [
      "Soft Cotton",
      "Seamless Feel",
      "Everyday Fit",
      "Breathable Wear",
    ],
    description:
      "Everyday cotton briefs with a soft seamless feel — easy comfort for long days.",
    details: [
      "Soft cotton stretch blend",
      "Comfortable mid-rise fit",
      "Seamless edges",
      "Breathable all-day wear",
    ],
    fabricCare: [
      "Machine wash cold",
      "Do not bleach",
      "Tumble dry low",
    ],
  },
  {
    id: "3",
    name: "Blush Matching Set",
    category: "Lingerie Sets",
    price: 3499,
    rating: 5,
    reviews: 74,
    sold: 842,
    image: "/home/product-set-1.png",
    gallery: [
      "/home/product-set-1.png",
      "/home/category-sets.png",
      "/home/product-bra-1.png",
      "/home/product-panty-1.png",
    ],
    colors: [
      { name: "Magenta", value: "#ea0066" },
      { name: "Deep Pink", value: "#c40055" },
    ],
    sizes: ["S", "M", "L"],
    features: ["Lace", "Padded"],
    highlights: [
      "Matching Set",
      "Soft Lace",
      "Padded Cups",
      "Pretty Finish",
    ],
    description:
      "A coordinated bra and panty set with soft lace detail for days you want comfort and polish together.",
    details: [
      "Matching bra and panty set",
      "Soft lace detailing",
      "Padded cups for shape",
      "Adjustable straps",
    ],
    fabricCare: [
      "Hand wash cold",
      "Do not bleach",
      "Lay flat to dry",
    ],
    isNew: true,
  },
  {
    id: "4",
    name: "Silk Sleep Cami",
    category: "Sleepwear",
    price: 2799,
    onSale: true,
    salePrice: 2299,
    rating: 4,
    reviews: 54,
    sold: 390,
    image: "/home/product-sleep-1.png",
    gallery: [
      "/home/product-sleep-1.png",
      "/home/category-nightwear.png",
      "/home/hero-slide-1.png",
      "/home/product-set-1.png",
    ],
    colors: [
      { name: "Cream", value: "#f5e6d3" },
      { name: "Magenta", value: "#ea0066" },
    ],
    sizes: ["S", "M", "L", "XL"],
    features: ["Soft"],
    highlights: [
      "Silky Soft",
      "Sleep Ready",
      "Light Drape",
      "Easy Comfort",
    ],
    description:
      "A soft sleep cami with gentle drape — made for quiet nights and easy mornings.",
    details: [
      "Soft silky fabric",
      "Relaxed sleep fit",
      "Light and breathable",
      "Easy layering piece",
    ],
    fabricCare: [
      "Hand wash cold",
      "Do not bleach",
      "Hang dry",
    ],
  },
  {
    id: "5",
    name: "Everyday Comfort Bra",
    category: "Bras",
    price: 1899,
    rating: 5,
    reviews: 141,
    sold: 1890,
    image: "/home/hero-slide-2.png",
    gallery: [
      "/home/hero-slide-2.png",
      "/home/product-bra-1.png",
      "/home/category-bras.png",
      "/home/hero-slide-1.png",
    ],
    colors: [
      { name: "White", value: "#ffffff" },
      { name: "Blush", value: "#f5d0c5" },
      { name: "Magenta", value: "#ea0066" },
      { name: "Black", value: "#1a1a1a" },
    ],
    sizes: ["32B", "34B", "36B", "38B", "32C", "34C"],
    features: ["Wireless", "Padded"],
    highlights: [
      "Wireless Comfort",
      "Soft Padding",
      "All Day Wear",
      "Easy Fit",
    ],
    description:
      "Your daily soft bra — wireless support that stays comfortable from start to finish.",
    details: [
      "Wireless padded cups",
      "Soft stretch band",
      "Adjustable straps",
      "Everyday seamless look",
    ],
    fabricCare: [
      "Hand wash cold",
      "Do not bleach",
      "Lay flat to dry",
    ],
    isBestSeller: true,
  },
  {
    id: "6",
    name: "Cloud Soft Bra",
    category: "Bras",
    price: 2199,
    rating: 5,
    reviews: 88,
    sold: 720,
    image: "/home/category-bras.png",
    gallery: [
      "/home/category-bras.png",
      "/home/product-bra-1.png",
      "/home/hero-slide-2.png",
      "/home/product-set-1.png",
    ],
    colors: [
      { name: "Magenta", value: "#ea0066" },
      { name: "Pink", value: "#ffb6c1" },
    ],
    sizes: ["32B", "34B", "36B", "38B"],
    features: ["Wireless", "Seamless"],
    highlights: [
      "Cloud Soft",
      "Seamless Cups",
      "Wireless Fit",
      "Light Feel",
    ],
    description:
      "Feels like a soft cloud against skin — seamless wireless comfort for daily wear.",
    details: [
      "Seamless wireless cups",
      "Soft stretch fabric",
      "Light everyday support",
      "Smooth under clothes",
    ],
    fabricCare: [
      "Hand wash cold",
      "Do not bleach",
      "Lay flat to dry",
    ],
    isNew: true,
  },
  {
    id: "7",
    name: "Active Support Sports Bra",
    category: "Sports Bras",
    price: 2599,
    rating: 4,
    reviews: 63,
    sold: 510,
    image: "/home/category-sports.png",
    gallery: [
      "/home/category-sports.png",
      "/home/hero-slide-1.png",
      "/home/category-bras.png",
      "/home/product-bra-1.png",
    ],
    colors: [
      { name: "Black", value: "#1a1a1a" },
      { name: "Magenta", value: "#ea0066" },
    ],
    sizes: ["S", "M", "L", "XL"],
    features: ["Wireless"],
    highlights: [
      "Active Support",
      "Stretch Fit",
      "Sweat Ready",
      "Secure Feel",
    ],
    description:
      "Support that moves with you — soft stretch for walks, workouts, and busy days.",
    details: [
      "Medium support fit",
      "Stretch performance fabric",
      "Secure band",
      "Wireless comfort",
    ],
    fabricCare: [
      "Machine wash cold",
      "Do not bleach",
      "Tumble dry low",
    ],
  },
  {
    id: "8",
    name: "Smooth Shape Brief",
    category: "Shapewear",
    price: 2999,
    onSale: true,
    salePrice: 2499,
    rating: 5,
    reviews: 47,
    sold: 430,
    image: "/home/category-shapewear.png",
    gallery: [
      "/home/category-shapewear.png",
      "/home/product-panty-1.png",
      "/home/category-panties.png",
      "/home/hero-slide-1.png",
    ],
    colors: [
      { name: "Blush", value: "#f5d0c5" },
      { name: "Black", value: "#1a1a1a" },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    features: ["Seamless"],
    highlights: [
      "Smooth Shape",
      "Soft Compression",
      "Invisible Edges",
      "All Day Wear",
    ],
    description:
      "Gentle shaping with soft compression — smooth under dresses without feeling tight.",
    details: [
      "Soft medium compression",
      "Seamless edges",
      "Comfortable high stretch",
      "Smooth under outfits",
    ],
    fabricCare: [
      "Hand wash cold",
      "Do not bleach",
      "Lay flat to dry",
    ],
  },
  {
    id: "9",
    name: "Rose Lace Panties",
    category: "Panties",
    price: 1199,
    onSale: true,
    salePrice: 999,
    rating: 5,
    reviews: 112,
    sold: 980,
    image: "/home/category-panties.png",
    gallery: [
      "/home/category-panties.png",
      "/home/product-panty-1.png",
      "/home/product-set-1.png",
      "/home/category-sets.png",
    ],
    colors: [
      { name: "Magenta", value: "#ea0066" },
      { name: "White", value: "#ffffff" },
    ],
    sizes: ["XS", "S", "M", "L"],
    features: ["Lace"],
    highlights: [
      "Soft Lace",
      "Pretty Finish",
      "Daily Comfort",
      "Easy Fit",
    ],
    description:
      "Delicate lace panties with a soft everyday fit — pretty without sacrificing comfort.",
    details: [
      "Soft lace detailing",
      "Comfort stretch waist",
      "Everyday coverage",
      "Breathable feel",
    ],
    fabricCare: [
      "Hand wash cold",
      "Do not bleach",
      "Lay flat to dry",
    ],
    isNew: true,
  },
  {
    id: "10",
    name: "Night Soft Lounge Set",
    category: "Sleepwear",
    price: 3999,
    rating: 5,
    reviews: 39,
    sold: 275,
    image: "/home/category-nightwear.png",
    gallery: [
      "/home/category-nightwear.png",
      "/home/product-sleep-1.png",
      "/home/hero-slide-1.png",
      "/home/product-set-1.png",
    ],
    colors: [
      { name: "Pink", value: "#ffb6c1" },
      { name: "Cream", value: "#f5e6d3" },
    ],
    sizes: ["S", "M", "L"],
    features: ["Soft"],
    highlights: [
      "Lounge Soft",
      "Relaxed Fit",
      "Night Ready",
      "Cozy Feel",
    ],
    description:
      "A soft lounge set for winding down — relaxed, cozy, and easy to live in.",
    details: [
      "Soft lounge fabric",
      "Relaxed night fit",
      "Comfortable stretch",
      "Ideal for home evenings",
    ],
    fabricCare: [
      "Machine wash cold",
      "Do not bleach",
      "Tumble dry low",
    ],
  },
  {
    id: "11",
    name: "Velvet Kiss Set",
    category: "Lingerie Sets",
    price: 4299,
    rating: 5,
    reviews: 58,
    sold: 460,
    image: "/home/category-sets.png",
    gallery: [
      "/home/category-sets.png",
      "/home/product-set-1.png",
      "/home/product-bra-1.png",
      "/home/category-bras.png",
    ],
    colors: [
      { name: "Deep Pink", value: "#c40055" },
      { name: "Black", value: "#1a1a1a" },
    ],
    sizes: ["S", "M", "L"],
    features: ["Lace", "Padded"],
    highlights: [
      "Velvet Soft",
      "Lace Detail",
      "Padded Cups",
      "Set Complete",
    ],
    description:
      "A richer matching set with soft velvet-kiss tones and lace detail for special everyday moments.",
    details: [
      "Coordinated matching set",
      "Padded soft cups",
      "Lace accent details",
      "Adjustable straps",
    ],
    fabricCare: [
      "Hand wash cold",
      "Do not bleach",
      "Lay flat to dry",
    ],
  },
  {
    id: "12",
    name: "Daily Soft Cup Bra",
    category: "Bras",
    price: 1699,
    onSale: true,
    salePrice: 1399,
    rating: 4,
    reviews: 77,
    sold: 1102,
    image: "/home/hero-slide-1.png",
    gallery: [
      "/home/hero-slide-1.png",
      "/home/hero-slide-2.png",
      "/home/product-bra-1.png",
      "/home/category-bras.png",
    ],
    colors: [
      { name: "White", value: "#ffffff" },
      { name: "Magenta", value: "#ea0066" },
      { name: "Blush", value: "#f5d0c5" },
    ],
    sizes: ["32B", "34B", "36B", "38B", "40B"],
    features: ["Wireless", "Cotton"],
    highlights: [
      "Soft Cups",
      "Cotton Comfort",
      "Wireless Fit",
      "Daily Ready",
    ],
    description:
      "Simple soft-cup comfort for daily wear — light, breathable, and easy under everything.",
    details: [
      "Soft cotton-feel cups",
      "Wireless everyday support",
      "Breathable stretch",
      "Easy all-day fit",
    ],
    fabricCare: [
      "Hand wash cold",
      "Do not bleach",
      "Lay flat to dry",
    ],
  },
];

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter((item) => item.id !== product.id)
    .sort((a, b) => {
      const aSame = a.category === product.category ? 1 : 0;
      const bSame = b.category === product.category ? 1 : 0;
      return bSame - aSame;
    })
    .slice(0, limit);
}

export const categoryCounts = [
  { name: "Bras", count: 42 },
  { name: "Panties", count: 28 },
  { name: "Lingerie Sets", count: 18 },
  { name: "Sports Bras", count: 14 },
  { name: "Shapewear", count: 12 },
  { name: "Sleepwear", count: 16 },
];

export const allSizes = ["XS", "S", "M", "L", "XL", "XXL"];

export const allColors = [
  { name: "Black", value: "#1a1a1a" },
  { name: "Cream", value: "#f5e6d3" },
  { name: "Blush", value: "#f5d0c5" },
  { name: "Pink", value: "#ffb6c1" },
  { name: "Magenta", value: "#ea0066" },
  { name: "Deep Pink", value: "#c40055" },
  { name: "White", value: "#ffffff" },
];

export const allFeatures = [
  "Padded",
  "Underwire",
  "Wireless",
  "Lace",
  "Seamless",
  "Cotton",
  "Soft",
];
