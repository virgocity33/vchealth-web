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
    detailedBenefits: "The Power of Propolis for Daily Defense\n\nPropolis is a highly concentrated, natural botanical powerhouse long revered for its ability to support the body’s immune system. Sourced from the protective resins bees use to safeguard their hives, a high-quality, alcohol-free propolis extract delivers a robust array of active compounds that help fortify your natural defenses. Whether you are navigating harsh seasonal challenges or simply looking to maintain optimal daily health, taking propolis internally provides deep-level reinforcements to help your system stay resilient, energized, and balanced.\n\nTargeted Support and Long-Term Vitality\n\nBeyond internal immune support, propolis is an exceptionally versatile tool for localized wellness. A few drops of the tincture can be applied directly to soothe the skin, promote a clear complexion, and maintain a healthy, comfortable oral environment when you need fast-acting surface support. Frequently incorporated into long-term vitality programs, this potent extract offers comprehensive, systemic support for anyone looking to build a strong, thriving foundation for their overall well-being.",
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
  }
];
