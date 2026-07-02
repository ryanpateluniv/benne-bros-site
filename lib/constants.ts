export const WHATSAPP_NUMBER = "917021785307";
export const WHATSAPP_MESSAGE =
  "Hi! I'd like to know more about Benne Bros";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;
export const INSTAGRAM_URL = "https://instagram.com/bennebros";
export const TEL_URL = "tel:+917021785307";
export const ADDRESS =
  "Shop No. 8, Navkar Navrang, Swami Vivekanand Road, opposite McDonald's, Jawahar Nagar, Goregaon West, Mumbai 400104";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Navkar+Navrang,+Swami+Vivekanand+Road,+Jawahar+Nagar,+Goregaon+West,+Mumbai+400104";
export const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=Navkar+Navrang,+Swami+Vivekanand+Road,+Jawahar+Nagar,+Goregaon+West,+Mumbai+400104&output=embed";

export type MenuItem = {
  name: string;
  description: string;
  image?: string;
  isPlaceholderImage?: boolean;
};

export const MENU_ITEMS: MenuItem[] = [
  {
    name: "Plain Benne Ghee Dosa",
    description: "Hand-pressed, butter-crisped edges, the one that started it all.",
    image: "/images/dosa-pic.jpeg",
  },
  {
    name: "Ghee Podi Idli",
    description: "Steamed soft, tossed in ghee and roasted gunpowder podi.",
    image: "/images/ghee-podi-idli.jpeg",
    isPlaceholderImage: true,
  },
  {
    name: "Filter Coffee",
    description: "Slow-decocted, frothed tall in the traditional davara-tumbler.",
    image: "/images/filter-coffee.jpeg",
    isPlaceholderImage: true,
  },
  {
    name: "Pineapple Sheera",
    description: "Semolina halwa, ghee-roasted with fresh pineapple and cashew.",
    image: "/images/pineapple-sheera.jpeg",
    isPlaceholderImage: true,
  },
  {
    name: "Davangere Open Dosa",
    description: "Extra butter, extra crisp — the open-faced Davangere classic.",
    image: "/images/devangere-open-dosa.jpeg",
    isPlaceholderImage: true,
  },
  {
    name: "Mysore Pak",
    description: "Ghee-soaked gram flour fudge, dense, rich, unapologetically sweet.",
    image: "/images/mysore-pak.jpeg",
    isPlaceholderImage: true,
  },
];

export const MARQUEE_ITEMS = [
  "Plain Benne Ghee Dosa",
  "Davangere Open Dosa",
  "Ghee Podi Idli",
  "Mysore Pak",
  "Filter Coffee",
  "Pineapple Sheera",
  "Rava Idli",
  "Set Dosa",
];
