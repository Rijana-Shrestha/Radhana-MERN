// API endpoints
export const API_URL = process.env.REACT_APP_API_URL || "/api";

// Product categories
export const PRODUCT_CATEGORIES = {
  wooden: "Wooden Engravings",
  qr: "QR Code Stands",
  keyring: "Custom Keyrings",
  award: "Awards & Trophies",
  numberplate: "Number Plates",
  signboard: "Signboards",
  neon: "Neon Lights",
  mug: "Custom Mugs",
  leafart: "Leaf Art",
};

// Order statuses
export const ORDER_STATUS = {
  Pending: "Pending",
  Processing: "Processing",
  Shipped: "Shipped",
  Delivered: "Delivered",
  Cancelled: "Cancelled",
};

// Payment methods
export const PAYMENT_METHODS = {
  eSewa: "eSewa",
  Khalti: "Khalti",
  bank: "Bank Transfer",
  cod: "Cash on Delivery",
};

// Badge colors
export const BADGE_COLORS = {
  Popular: "bg-green-500",
  New: "bg-secondary",
  Trending: "bg-primary",
  Hot: "bg-orange-500",
  Sale: "bg-red-500",
  Premium: "bg-purple-600",
};

// Navigation links
export const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
  { name: "Gallery", path: "/gallery" },
  { name: "About Us", path: "/about-us" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

// Social links
export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/radhanaart",
  instagram: "https://instagram.com/radhanaart",
  youtube: "https://youtube.com/radhanaart",
  whatsapp: "https://wa.me/9779823939106",
};

// Contact info
export const CONTACT_INFO = {
  phone: "+977 9823939106",
  email: "radhanaart@gmail.com",
  address: "Sitapaila, Kathmandu, Nepal",
  hours: "Sun – Fri: 10:00 AM – 7:00 PM",
  saturday: "Closed",
};
