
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
    name: "Premium Liquid B12 (Adeno/Cyano)",
    category: "Daily Essentials",
    rating: 5.0,
    image: getPlaceholderImage("supp-b12"),
    benefits: ["Neurological Support", "Nerves", "Vitality"],
    description: "A highly bioavailable blend for optimal nervous system support.",
    detailedBenefits: "This specialized blend of adenosylcobalamin and methylcobalamin provides essential support for the entire nervous system. It works to protect and repair nerve tissues while supporting cognitive function and mental clarity. By offering a direct path to the bloodstream, this liquid form ensures that the body can quickly utilize these vital nutrients to maintain energy levels and systemic resilience against daily stressors.\n\nIn addition to its neurological benefits, this pure formulation supports healthy metabolic function and the production of red blood cells. It is a cornerstone for maintaining long-term vitality and focus, helping to clear brain fog and support a balanced mood. Regular use provides the foundational elements needed for the body to sustain its natural recovery processes and peak performance.",
    amazonUrl: "https://amzn.to/4rh8ti1",
  },
  {
    id: "goldenseal-tincture",
    slug: "goldenseal-tincture",
    name: "Organic Goldenseal Tincture (Alcohol-Free)",
    category: "Immune",
    rating: 4.9,
    image: getPlaceholderImage("supp-zinc"),
    benefits: ["Immune Strength", "Digestive Health", "Cleansing"],
    description: "A potent alcohol-free extract for targeted immune and digestive support.",
    detailedBenefits: "Goldenseal is a powerful herb traditionally used to support the immune system and maintain healthy mucous membranes throughout the body. This alcohol-free tincture provides a concentrated source of berberine, which helps to clear pathways and support the body's natural defense mechanisms during times of seasonal challenge. It is an essential tool for those looking to fortify their system and maintain optimal respiratory health.\n\nFurthermore, this high-quality extract supports the health of the digestive tract by soothing inflammation and promoting a balanced internal environment. Its gentle yet effective properties make it a vital component of any deep-cleansing protocol, helping to remove impurities while supporting the liver's natural functions. Consistent use ensures that your body has the botanical support required for sustained vitality and systemic resilience.",
    amazonUrl: "https://amzn.to/4u3omuW",
  },
  {
    id: "micro-c",
    slug: "micro-c",
    name: "Buffered Vitamin C with Rose Hips",
    category: "Immune",
    rating: 4.9,
    image: getPlaceholderImage("supp-micro-c"),
    benefits: ["Adrenal Support", "Antioxidants", "Skin"],
    description: "A buffered Vitamin C formula that is exceptionally gentle on the stomach.",
    detailedBenefits: "This unique Vitamin C formula is buffered to ensure it remains non-acidic and gentle on even the most sensitive digestive systems. Enhanced with rose hips and grape seed extract, it provides a synergistic boost of antioxidants that help neutralize free radicals and support systemic purification. It is vital for flushing out metabolic waste and revitalizing the blood supply for improved overall health.\n\nBeyond immune support, this formulation is crucial for the health of the adrenal glands and the natural production of collagen. It supports the structural health of joints, skin, and the cardiovascular system while providing a steady stream of bioavailable nutrients. This balanced approach to Vitamin C ensures your body can effectively use it for tissue repair and maintaining consistent energy levels throughout the day.",
    amazonUrl: "https://amazon.com/",
  },
  {
    id: "lemon-balm",
    slug: "lemon-balm",
    name: "Organic Lemon Balm Extract",
    category: "Neurological",
    rating: 4.8,
    image: getPlaceholderImage("supp-lemon-balm"),
    benefits: ["Calming", "Sleep Support", "Stress"],
    description: "A potent alcohol-free extract to soothe the nervous system.",
    detailedBenefits: "Lemon balm is a powerful yet gentle herb known for its ability to soothe the nervous system and promote a sense of calm. This alcohol-free extract specifically targets nerve endings throughout the body, helping to alleviate tension and support digestive comfort. It is an excellent choice for those looking to manage daily stress and maintain emotional balance naturally.\n\nWhen incorporated into a nightly routine, it supports deep relaxation and restful sleep without causing morning grogginess. Its gentle properties also provide a layer of support for the body’s natural response to environmental stressors. This pure extract captures the essence of the plant to provide concentrated support for the mind and body during times of tension or rest.",
    amazonUrl: "https://amazon.com/",
  },
  {
    id: "spirulina",
    slug: "spirulina",
    name: "Pure Spirulina Powder",
    category: "Detox",
    rating: 4.9,
    image: getPlaceholderImage("supp-b12"),
    benefits: ["Detoxification", "Brain Health", "Nutrients"],
    description: "A nutrient-dense superfood for deep cellular support.",
    detailedBenefits: "This nutrient-rich superfood is an essential tool for supporting the body's natural detoxification pathways at a cellular level. Packed with highly absorbable proteins and essential minerals, spirulina helps draw out impurities while nourishing the liver and supporting cognitive health. It provides a level of deep nutrition that helps clear the path for improved mental clarity and physical energy.\n\nOur sourced spirulina is selected for its purity and high chlorophyll content, providing a concentrated source of vitamins that are easily assimilated by the body. Whether added to a smoothie or taken as part of a daily protocol, it offers robust support for the immune system and sustained energy. It is a vital component for anyone seeking to enhance their nutritional intake and support their body's internal cleansing processes.",
    amazonUrl: "https://amazon.com/",
  },
  {
    id: "barley-grass",
    slug: "barley-grass",
    name: "Barley Grass Juice Powder",
    category: "Detox",
    rating: 5.0,
    image: getPlaceholderImage("supp-micro-c"),
    benefits: ["Alkalizing", "Digestion", "Enzymes"],
    description: "A concentrated juice powder for alkalizing and revitalizing the system.",
    detailedBenefits: "This concentrated juice powder is loaded with living enzymes and chlorophyll, making it one of the most effective tools for alkalizing the body. It helps restore a healthy internal balance, which is necessary for efficient nutrient absorption and cellular vitality. As part of a cleansing routine, it assists in the removal of metabolic waste from the digestive tract and supports liver health.\n\nUnlike standard grass powders, this juice extract is designed for maximum absorption and is easily processed by the digestive system. It provides a wide spectrum of vitamins and minerals that support consistent energy production and contribute to a vibrant, healthy complexion. Regular inclusion helps rejuvenate the body from the inside out, supporting a healthy digestive environment and overall systemic wellness.",
    amazonUrl: "https://amazon.com/",
  }
];
