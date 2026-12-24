import { formatINR } from "./format";

export const FREE_SHIPPING_THRESHOLD = 2999;
export const FLAT_SHIPPING = 99;
export const SUPPORT_EMAIL = "support@vanta.example";

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "New Arrivals", to: "/new-arrivals" },
  { label: "Collections", to: "/collections" },
  { label: "About", to: "/about" },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "X / Twitter", href: "https://x.com" },
  { label: "YouTube", href: "https://www.youtube.com" },
  { label: "Pinterest", href: "https://www.pinterest.com" },
];

export const ANNOUNCEMENTS = [
  "Drop 001: The Nocturne Collection is live",
  `Free shipping on orders above ${formatINR(FREE_SHIPPING_THRESHOLD)}`,
  "Limited quantities, no restocks",
  "Easy 7-day returns",
];