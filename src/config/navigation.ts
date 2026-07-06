import {
  LayoutGrid,
  ShoppingBag,
  Zap,
  UtensilsCrossed,
  Wrench,
  Wallet,
  Store,
  User,
  Package,
  Heart,
  Award,
  Gift,
  Headphones,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type TabItem = {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  icon: LucideIcon;
};

export type LoginMenuItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const tabs: TabItem[] = [
  { id: "all", label: "All Categories", shortLabel: "All", href: "/", icon: LayoutGrid },
  { id: "bazaar", label: "Bazaar", shortLabel: "Bazaar", href: "/bazaar", icon: ShoppingBag },
  { id: "instant", label: "Instant", shortLabel: "Instant", href: "/instant", icon: Zap },
  { id: "food", label: "Food", shortLabel: "Food", href: "/food", icon: UtensilsCrossed },
  { id: "services", label: "Services for You", shortLabel: "Services", href: "/services", icon: Wrench },
  { id: "erupee", label: "e-₹ wallet", shortLabel: "e-₹ wallet", href: "/erupee", icon: Wallet },
  { id: "become-a-seller", label: "Become a Seller", shortLabel: "Sell", href: "/become-a-seller", icon: Store },
];

export const loginMenuItems: LoginMenuItem[] = [
  { label: "My Profile", href: "/profile", icon: User },
  { label: "Orders", href: "/orders", icon: Package },
  { label: "Wishlist", href: "/wishlist", icon: Heart },
  { label: "Become a Seller", href: "/become-a-seller", icon: Store },
  { label: "Rewards", href: "/rewards", icon: Award },
  { label: "Gift Cards", href: "/gift-cards", icon: Gift },
  { label: "24X7 Customer Care", href: "/support", icon: Headphones },
  { label: "Download App", href: "/download", icon: Smartphone },
];
