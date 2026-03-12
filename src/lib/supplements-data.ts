
export interface SupplementData {
  id: string;
  slug: string;
  name: string;
  category: string;
  benefits: string[];
  description: string;
  detailedBenefits: string;
  amazonUrl: string;
}

export const MM_SUPPLEMENTS: SupplementData[] = [
  {
    id: "propolis-tincture",
    slug: "propolis-tincture",
    name: "Organic Propolis Tincture",
    category: "Immune",
    benefits: [
      "Daily Immune Defense",
      "Systemic Resilience",
      "Targeted Surface Support",
      "Long-Term Vitality",
      "Pure Alcohol-Free Extract"
    ],
    description: "A highly concentrated, natural botanical powerhouse long revered for its ability to support the body’s immune system.",
    detailedBenefits: "The Power of Propolis for Daily Defense\n\nPropolis is a highly concentrated, natural botanical powerhouse long revered for its ability to support the body’s immune system. Sourced from the protective resins bees use to safeguard their hives, a high-quality, alcohol-free propolis extract delivers a robust array of active compounds that help fortify your natural defenses. Whether you are navigating harsh seasonal challenges or simply looking to maintain optimal daily health, taking propolis internally provides deep-level reinforcements to help your system stay resilient, energized, and balanced.\n\nTargeted Support and Long-Term Vitality\n\nBeyond internal immune support, propolis is an exceptionally versatile tool for localized wellness. A few drops of the tincture can be applied directly to soothe the skin, promote a clear complexion, and maintain a healthy, comfortable oral environment when you need fast-acting surface support. Frequently incorporated into long-term vitality routines, this potent extract offers comprehensive, systemic support for anyone looking to build a strong, thriving foundation for their overall well-being.",
    amazonUrl: "https://amzn.to/4rh8ti1",
  },
  {
    id: "goldenseal-tincture",
    slug: "goldenseal-tincture",
    name: "Organic Goldenseal Tincture",
    category: "Immune",
    benefits: ["Immune Strength", "Digestive Health", "Cleansing"],
    description: "A potent alcohol-free extract for targeted immune and digestive support.",
    detailedBenefits: "Goldenseal is a potent botanical traditionally utilized for its remarkable ability to support the body’s mucous membranes and maintain a healthy internal environment. This alcohol-free tincture is rich in berberine, a naturally occurring alkaloid that is prized for its cleansing properties and its role in supporting the immune system during times of challenge.\n\nIn addition to its targeted immune support, goldenseal is a cornerstone for those focused on deep internal purification. It supports the liver’s natural functions and assists in the removal of impurities, helping to revitalize the system from the inside out. This concentrated extract is formulated to be gentle yet effective, providing the botanical strength needed to sustain energy levels and support the body’s natural recovery processes without the use of harsh additives or alcohol.",
    amazonUrl: "https://amzn.to/4u3omuW",
  },
  {
    id: "zinc-sulfate",
    slug: "zinc-sulfate",
    name: "Liquid Zinc Sulfate",
    category: "Daily Essentials",
    benefits: ["Immune Defense", "Metabolic Support", "Cellular Repair", "Neurological Health", "Rapid Absorption"],
    description: "An essential liquid mineral formula for peak immune function and systemic resilience.",
    detailedBenefits: "Zinc sulfate is a critical trace mineral that serves as a cornerstone for a high-functioning immune system and optimal metabolic performance. Our high-purity, alcohol-free liquid formula is engineered for maximum bioavailability, ensuring that your body can rapidly utilize this essential nutrient to fortify its natural defenses and maintain systemic balance against daily stressors.\n\nIn addition to its role in immune health, zinc sulfate is vital for cellular regeneration, neurological stability, and skin integrity. It is an indispensable tool for anyone pursuing a high-performance lifestyle, providing the deep-level support needed to sustain energy, promote cognitive clarity, and ensure that every biological system is operating at its peak potential.",
    amazonUrl: "https://a.co/d/02s0QYiE",
  },
  {
    id: "lemon-balm-tincture",
    slug: "lemon-balm-tincture",
    name: "Organic Lemon Balm Tincture",
    category: "Neurological",
    benefits: ["Calming Support", "Nervous System Health", "Digestive Balance", "Stress Resilience", "Pure Alcohol-Free Extract"],
    description: "A gentle yet powerful botanical long-valued for its ability to soothe the nervous system and promote emotional balance.",
    detailedBenefits: "Lemon balm is a gentle yet powerful botanical long-valued for its ability to soothe the nervous system and promote emotional balance. Our high-purity, alcohol-free liquid extract provides a concentrated dose of calming compounds that help reduce feelings of stress and tension, making it an essential tool for maintaining focus and resilience in a fast-paced environment.\n\nBeyond its calming effects, lemon balm offers significant digestive support and systemic benefits. It helps maintain a healthy gut-brain axis and supports the body's natural response to environmental stressors. This versatile liquid formula is designed for rapid absorption, providing the clean, plant-based support needed to reclaim your vitality and sustain peak performance throughout the day.",
    amazonUrl: "https://a.co/d/0352lV4a",
  }
];
