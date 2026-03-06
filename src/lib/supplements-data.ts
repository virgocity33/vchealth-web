
import { getPlaceholderImage, type ImagePlaceholder } from "./placeholder-images";

export interface SupplementData {
  id: string;
  slug: string;
  name: string;
  category: string;
  rating: number;
  image: ImagePlaceholder;
  benefits: string[];
  description: string;
  detailedBenefits: string;
  amazonUrl: string;
}

export const MM_SUPPLEMENTS: SupplementData[] = [
  {
    id: "liquid-b12",
    slug: "liquid-b12",
    name: "Liquid B12 (Adeno/Cyano)",
    category: "Daily Essentials",
    rating: 5.0,
    image: getPlaceholderImage("supp-b12"),
    benefits: ["Neurological Support", "Nerve Health", "Energy"],
    description: "A highly absorbable blend of adenosylcobalamin and methylcobalamin.",
    detailedBenefits: "This specific blend supports the entire central nervous system. It helps protect nerves from oxidative stress and is essential for anyone dealing with mystery symptoms, fatigue, or neurological issues.",
    amazonUrl: "https://amazon.com/",
  },
  {
    id: "liquid-zinc",
    slug: "liquid-zinc",
    name: "Liquid Zinc Sulfate",
    category: "Immune",
    rating: 4.9,
    image: getPlaceholderImage("supp-zinc"),
    benefits: ["Immune Strength", "Liver Support", "Defense"],
    description: "A gentle yet powerful liquid ionic zinc sulfate.",
    detailedBenefits: "Zinc is a foundational weapon for the body's defenses. Most people are chronically zinc deficient. This liquid form is easily recognized and used by the body to strengthen white blood cells and support liver health.",
    amazonUrl: "https://amazon.com/",
  },
  {
    id: "micro-c",
    slug: "micro-c",
    name: "Micro-C with Rose Hips",
    category: "Immune",
    rating: 4.9,
    image: getPlaceholderImage("supp-micro-c"),
    benefits: ["Adrenal Support", "Immune Boost", "Gentle"],
    description: "A buffered form of Vitamin C that is easy on the digestive system.",
    detailedBenefits: "Micro-C is essential for supporting the adrenals and flushing out toxins. The addition of rose hips and grape seed extract makes it a potent antioxidant powerhouse that doesn't cause the acidity of standard ascorbic acid.",
    amazonUrl: "https://amazon.com/",
  },
  {
    id: "lemon-balm",
    slug: "lemon-balm",
    name: "Lemon Balm Extract",
    category: "Neurological",
    rating: 4.8,
    image: getPlaceholderImage("supp-lemon-balm"),
    benefits: ["Calms System", "Sleep Aid", "Stress"],
    description: "A potent alcohol-free herbal extract.",
    detailedBenefits: "Lemon Balm is an incredible gift for the nervous system. It specifically helps calm the nerves in the digestive tract and supports restful sleep and stress management.",
    amazonUrl: "https://amazon.com/",
  },
  {
    id: "spirulina",
    slug: "spirulina",
    name: "Pure Spirulina Powder",
    category: "Detox",
    rating: 4.9,
    image: getPlaceholderImage("supp-b12"),
    benefits: ["Detox Support", "Brain Health", "Amino Acids"],
    description: "The most powerful superfood for supporting natural detoxification.",
    detailedBenefits: "Spirulina is a core component of advanced detoxification protocols. It helps draw out impurities from the brain, central nervous system, and liver, and provides a vast array of absorbable nutrients.",
    amazonUrl: "https://amazon.com/",
  },
  {
    id: "barley-grass",
    slug: "barley-grass",
    name: "Barley Grass Juice Powder",
    category: "Detox",
    rating: 5.0,
    image: getPlaceholderImage("supp-micro-c"),
    benefits: ["Digestive Health", "Detox", "Chlorophyll"],
    description: "Pure juice powder, not fiber-filled grass powder.",
    detailedBenefits: "An essential component for deep system cleansing. It is incredibly alkalizing and nutrient-dense, supporting overall vitality, liver health, and efficient nutrient absorption.",
    amazonUrl: "https://amazon.com/",
  }
];
