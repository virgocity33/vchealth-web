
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
    detailedBenefits: "This premium blend of adenosylcobalamin and methylcobalamin is a fundamental building block for neurological health. By supporting the central nervous system, it helps protect delicate nerve tissues from oxidative stress and environmental toxins, which can often manifest as brain fog or persistent fatigue.\n\nUnlike standard B12 supplements, this specific liquid form bypasses complex digestive processes for rapid absorption. It is essential for maintaining high energy levels and cognitive clarity, making it a cornerstone for anyone looking to optimize their daily performance and long-term vital health.",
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
    detailedBenefits: "Zinc is an indispensable mineral that acts as a primary defense for the body’s immune system. This liquid ionic form is specifically formulated to be gentle on the stomach while providing maximum bio-availability, allowing the body to immediately utilize it to strengthen white blood cell production and function.\n\nIn addition to immune support, zinc plays a critical role in liver health and the removal of deep-seated impurities. Incorporating this high-quality sulfate form into your daily routine helps maintain a robust shield against external stressors and supports the natural recovery processes of the body.",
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
    detailedBenefits: "This specialized form of Vitamin C is buffered to ensure it is exceptionally gentle on the digestive tract, making it suitable for even the most sensitive systems. Enhanced with rose hips and grape seed extract, it provides a powerful synergistic boost of antioxidants that help neutralize free radicals throughout the body.\n\nBeyond simple immune support, Micro-C is vital for the health of the adrenal glands and the production of collagen. It serves as a key tool for systemic cleansing, helping to flush out metabolic waste while supporting the structural integrity of your skin, joints, and cardiovascular system.",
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
    detailedBenefits: "Lemon balm is a gentle yet profound herbal gift for the nervous system, known for its ability to calm both the mind and the body. This alcohol-free extract works specifically on the nerve endings throughout the digestive tract, helping to alleviate tension and promote a sense of overall well-being.\n\nIt is particularly effective when used before sleep or during periods of high stress, as it helps regulate the body’s natural relaxation response. Its mild properties also provide a layer of protection for the system, making it a versatile addition to any wellness protocol focused on stress management and restful recovery.",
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
    detailedBenefits: "This nutrient-dense superfood is one of the most powerful tools available for supporting the body’s natural detoxification pathways. Rich in absorbable proteins and essential amino acids, spirulina helps draw out impurities from the brain and liver, effectively clearing the way for improved cognitive function and cellular vitality.\n\nOur spirulina is sourced for its purity and high chlorophyll content, ensuring you receive a concentrated dose of vitamins and minerals. Whether mixed into a morning smoothie or taken as part of a structured protocol, it provides the deep nutritional support needed to thrive in a modern environment.",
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
    detailedBenefits: "Not to be confused with standard ground grass powder, this concentrated juice powder is packed with living enzymes and life-giving chlorophyll. It is highly alkalizing and helps restore the body’s natural pH balance, which is essential for efficient nutrient absorption and metabolic health.\n\nAs a key component of deep system cleansing, barley grass juice powder helps sweep away waste products from the intestinal tract. It provides a broad spectrum of minerals and vitamins that support energy production and help maintain a healthy, vibrant complexion from the inside out.",
    amazonUrl: "https://amazon.com/",
  }
];
