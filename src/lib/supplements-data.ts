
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
    id: "propolis-tincture",
    slug: "propolis-tincture",
    name: "Organic Propolis Tincture (Alcohol-Free)",
    category: "Immune",
    rating: 5.0,
    image: getPlaceholderImage("supp-b12"),
    benefits: ["Immune Defense", "Nervous System", "Antioxidants"],
    description: "A powerful, resinous bee extract for peak immune resilience and systemic support.",
    detailedBenefits: "Propolis is a powerful resinous substance collected by honeybees, often referred to as nature's ultimate defense system. In the world of holistic wellness, it is celebrated for its incredible concentration of polyphenols and flavonoids, which serve as a foundational support for the immune system. This alcohol-free tincture provides a bioavailable way to fortify the body's natural barriers against environmental stressors while supporting overall systemic resilience and long-term vitality.\n\nBeyond its immune-boosting properties, propolis is highly regarded for its ability to soothe and protect the delicate linings of the respiratory and digestive tracts. Its naturally occurring compounds work to promote healthy tissue regeneration and maintain a balanced internal environment. This pure, non-alcoholic extract is designed for maximum absorption, making it an ideal daily companion for those seeking to enhance their physical performance and maintain a clear, focused mind throughout the seasons.",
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
    detailedBenefits: "Goldenseal is a potent botanical traditionally utilized for its remarkable ability to support the body’s mucous membranes and maintain a healthy internal environment. This alcohol-free tincture is rich in berberine, a naturally occurring alkaloid that is prized for its cleansing properties and its role in supporting the immune system during times of challenge. It acts as a powerful ally for the respiratory and digestive systems, helping to clear pathways and promote long-term systemic health.\n\nIn addition to its targeted immune support, goldenseal is a cornerstone for those focused on deep internal purification. It supports the liver’s natural functions and assists in the removal of impurities, helping to revitalize the system from the inside out. This concentrated extract is formulated to be gentle yet effective, providing the botanical strength needed to sustain energy levels and support the body’s natural recovery processes without the use of harsh additives or alcohol.",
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
    detailedBenefits: "This specialized Vitamin C formula is buffered to ensure it remains non-acidic and gentle on even the most sensitive digestive systems. Enhanced with rose hips and grape seed extract, it provides a synergistic boost of antioxidants that help neutralize free radicals and support systemic purification. It is vital for flushing out metabolic waste and revitalizing the blood supply for improved overall health and resilience.\n\nBeyond immune support, this formulation is crucial for the health of the adrenal glands and the natural production of collagen. It supports the structural health of joints, skin, and the cardiovascular system while providing a steady stream of bioavailable nutrients. This balanced approach to Vitamin C ensures your body can effectively use it for tissue repair and maintaining consistent energy levels throughout the day without digestive discomfort.",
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
    detailedBenefits: "Lemon balm is a powerful yet gentle herb known for its ability to soothe the nervous system and promote a profound sense of calm. This alcohol-free extract specifically targets nerve endings throughout the body, helping to alleviate tension and support digestive comfort. It is an excellent choice for those looking to manage daily stress and maintain emotional balance naturally while supporting cognitive clarity.\n\nWhen incorporated into a nightly routine, it supports deep relaxation and restful sleep without causing morning grogginess. Its gentle properties also provide a layer of support for the body’s natural response to environmental stressors and seasonal challenges. This pure extract captures the essence of the plant to provide concentrated support for the mind and body during times of tension or rest, promoting long-term nervous system health.",
    amazonUrl: "https://amazon.com/",
  }
];
