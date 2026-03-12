
import { getPlaceholderImage, type ImagePlaceholder } from "./placeholder-images";

export interface SupplementData {
  id: string;
  slug: string;
  name: string;
  category: string;
  rating: number;
  image: {
    imageUrl: string;
    imageHint: string;
  };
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
    image: {
      imageUrl: "/propolis.png", // User should upload this to public/propolis.png
      imageHint: "tincture bottle"
    },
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
    image: {
      imageUrl: "/goldenseal.png", // User should upload this to public/goldenseal.png
      imageHint: "herbal extract"
    },
    benefits: ["Immune Strength", "Digestive Health", "Cleansing"],
    description: "A potent alcohol-free extract for targeted immune and digestive support.",
    detailedBenefits: "Goldenseal is a potent botanical traditionally utilized for its remarkable ability to support the body’s mucous membranes and maintain a healthy internal environment. This alcohol-free tincture is rich in berberine, a naturally occurring alkaloid that is prized for its cleansing properties and its role in supporting the immune system during times of challenge. It acts as a powerful ally for the respiratory and digestive systems, helping to clear pathways and promote long-term systemic health.\n\nIn addition to its targeted immune support, goldenseal is a cornerstone for those focused on deep internal purification. It supports the liver’s natural functions and assists in the removal of impurities, helping to revitalize the system from the inside out. This concentrated extract is formulated to be gentle yet effective, providing the botanical strength needed to sustain energy levels and support the body’s natural recovery processes without the use of harsh additives or alcohol.",
    amazonUrl: "https://amzn.to/4u3omuW",
  }
];
