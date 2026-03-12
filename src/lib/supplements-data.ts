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
      "Immune & Respiratory Support",
      "Throat & Oral Care",
      "Neurological & Nerve Relief",
      "Systemic Defense",
      "Targeted Topical Relief"
    ],
    description: "A potent, natural medicinal tool renowned for its powerful antibacterial and antiviral properties.",
    detailedBenefits: "Propolis is a potent, natural medicinal tool renowned for its powerful antibacterial and antiviral properties. When sourced for high quality, it delivers an array of active protective compounds that can help the body slow down, fight, and recover from a wide variety of infections.\n\nWhether used for acute symptom relief or long-term chronic support, propolis is a highly versatile addition to any wellness routine.\n\nComprehensive Health Benefits:\nTaken internally as an intensive therapy, propolis helps address a broad spectrum of acute conditions, including:\n\nImmune & Respiratory Support: Helps combat colds, the flu, coughs, bronchitis, pneumonia, sinus infections, allergies, and postnasal drip.\n\nThroat & Oral Care: Soothes sore throats, strep throat, tonsillitis, and pain in the gums, teeth, or tongue.\n\nNeurological & Nerve Relief: Provides support for migraines, headaches, shingles, trigeminal neuralgia, and acute, unexplained neurological symptoms.\n\nSystemic Defense: Aids in addressing ear infections, UTIs, bladder and kidney infections, fevers, chills, and night sweats.\n\nTargeted Topical Relief:\nBeyond internal use, propolis works exceptionally well as a targeted topical therapy. Applying a few drops of the tincture directly to cold sores, fever blisters, herpes simplex 1, canker sores, and mouth ulcers can significantly speed up the healing process.\n\nLong-Term Wellness & Chronic Care:\nPropolis isn't just for acute illnesses; it is frequently incorporated into long-term daily supplement protocols. It provides vital, deep-level support for those managing chronic illnesses, autoimmune disorders, dysautonomia, and complex neurological conditions (such as MS, ALS, brain inflammation, and chronic fatigue issues like mononucleosis).\n\nChoosing the Right Formula:\nFor the best results, look for a high-quality, truly alcohol-free tincture. While propolis is one of the rare medicinal supplements where a trace amount of specific alcohols might not entirely negate its powerful benefits, an alcohol-free extraction is always the optimal choice for purity and effectiveness.",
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
