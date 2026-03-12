
export interface SupplementData {
  payload?: any;
  id: string;
  slug: string;
  name: string;
  category: string;
  benefits: string[];
  description: string;
  detailedBenefits: string;
  amazonUrl: string;
  secondaryAmazonUrl?: string;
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
    detailedBenefits: "The Power of Propolis for Daily Defense\n\nPropolis is a highly concentrated, natural botanical powerhouse long revered for its ability to support the body’s immune system. Sourced from the protective resins bees use to safeguard their hives, a high-quality, alcohol-free propolis extract delivers a robust array of active compounds that help fortify your natural defenses. Whether you are navigating harsh seasonal challenges or simply looking to maintain optimal daily health, taking propolis internally provides deep-level reinforcements to help your system stay resilient, energized, and balanced.\n\nTargeted Support and Long-Term Vitality\n\nBeyond internal immune support, propolis is an exceptionally versatile tool for localized wellness. A few drops of the tincture can be applied directly to soothe the skin, promote a clear complexion, and maintain a healthy, comfortable oral environment when you need fast-acting surface support. Frequently incorporated into long-term vitality methods, this potent extract offers comprehensive, systemic support for anyone looking to build a strong, thriving foundation for their overall well-being.",
    amazonUrl: "https://amzn.to/4bmkRHq",
  },
  {
    id: "goldenseal-tincture",
    slug: "goldenseal-tincture",
    name: "Organic Goldenseal Tincture",
    category: "Immune",
    benefits: ["Immune Strength", "Digestive Health", "Cleansing"],
    description: "A potent alcohol-free extract for targeted immune and digestive support.",
    detailedBenefits: "Goldenseal is a potent botanical traditionally utilized for its remarkable ability to support the body’s mucous membranes and maintain a healthy internal environment. This alcohol-free tincture is rich in berberine, a naturally occurring alkaloid that is prized for its cleansing properties and its role in supporting the immune system during times of challenge.\n\nIn addition to its targeted immune support, goldenseal is a cornerstone for those focused on deep internal purification. It supports the liver’s natural functions and assists in the removal of impurities, helping to revitalize the system from the inside out. This concentrated extract is formulated to be gentle yet effective, providing the botanical strength needed to sustain energy levels and support the body’s natural recovery processes without the use of harsh additives or alcohol.",
    amazonUrl: "https://amzn.to/4bIDXIf",
  },
  {
    id: "zinc-sulfate",
    slug: "zinc-sulfate",
    name: "Liquid Zinc Sulfate",
    category: "Daily Essentials",
    benefits: ["Immune Defense", "Metabolic Support", "Cellular Repair", "Neurological Health", "Rapid Absorption"],
    description: "An essential liquid mineral formula for peak immune function and systemic resilience.",
    detailedBenefits: "Zinc sulfate is a critical trace mineral that serves as a cornerstone for a high-functioning immune system and optimal metabolic performance. Our high-purity, alcohol-free liquid formula is engineered for maximum bioavailability, ensuring that your body can rapidly utilize this essential nutrient to fortify its natural defenses and maintain systemic balance against daily stressors.\n\nIn addition to its role in immune health, zinc sulfate is vital for cellular regeneration, neurological stability, and skin integrity. It is an indispensable tool for anyone pursuing a high-performance lifestyle, providing the deep-level support needed to sustain energy, promote cognitive clarity, and ensure that every biological system is operating at its peak potential.",
    amazonUrl: "https://amzn.to/4lrDQVF",
    secondaryAmazonUrl: "https://amzn.to/40rTTsX"
  },
  {
    id: "lemon-balm-tincture",
    slug: "lemon-balm-tincture",
    name: "Organic Lemon Balm Tincture",
    category: "Neurological",
    benefits: ["Calming Support", "Nervous System Health", "Digestive Balance", "Stress Resilience", "Pure Alcohol-Free Extract"],
    description: "A gentle yet powerful botanical long-valued for its ability to soothe the nervous system and promote emotional balance.",
    detailedBenefits: "Lemon balm is a gentle yet powerful botanical long-valued for its ability to soothe the nervous system and promote emotional balance. Our high-purity, alcohol-free liquid extract provides a concentrated dose of calming compounds that help reduce feelings of stress and tension, making it an essential tool for maintaining focus and resilience in a fast-paced environment.\n\nBeyond its calming effects, lemon balm offers significant digestive support and systemic benefits. It helps maintain a healthy gut-brain axis and supports the body's natural response to environmental stressors. This versatile liquid formula is designed for rapid absorption, providing the clean, plant-based support needed to reclaim your vitality and sustain peak performance throughout the day.",
    amazonUrl: "https://amzn.to/4t0modJ",
  },
  {
    id: "liquid-b12",
    slug: "liquid-b12",
    name: "High-Potency Liquid B12",
    category: "Neurological",
    benefits: ["Cognitive Function", "Energy Metabolism", "Nerve Health", "Rapid Absorption", "Pure Alcohol-Free Formula"],
    description: "An essential liquid vitamin formula for peak neurological performance and sustained energy metabolism.",
    detailedBenefits: "Vitamin B12 is an essential nutrient vital for maintaining healthy nerve cells and producing DNA and RNA, the body's genetic material. Our high-potency liquid B12 formula is specifically designed to support cognitive function, enhance mental clarity, and provide a natural boost to energy metabolism without the crash associated with stimulants. It is a cornerstone for high-achievers looking to maintain peak neurological performance and emotional stability.\n\nSourced for maximum purity and bioavailability, this alcohol-free liquid extract ensures rapid absorption directly into the system, bypassing common digestive hurdles. Regular inclusion of liquid B12 in your daily wellness methods helps support cardiovascular health by maintaining healthy homocysteine levels and promotes overall systemic resilience. It is the ideal choice for those seeking a clean, effective way to fortify their body's foundational vitality and long-term well-being.",
    amazonUrl: "https://a.co/d/00pZnCg0",
  },
  {
    id: "ashwagandha-tincture",
    slug: "ashwagandha-tincture",
    name: "Organic Ashwagandha Tincture",
    category: "Daily Essentials",
    benefits: ["Stress Resilience", "Cortisol Balance", "Cognitive Support", "Restorative Sleep", "Pure Adaptogenic Extract"],
    description: "A premier adaptogenic herb celebrated for its ability to help the body manage stress and maintain balance.",
    detailedBenefits: "Ashwagandha is a premier adaptogenic herb celebrated for its ability to help the body manage stress and maintain homeostasis. Our high-purity, alcohol-free liquid extract provides a concentrated dose of withanolides, the active compounds responsible for its powerful stress-resilient properties, making it an essential tool for those navigating high-pressure environments and seeking to reclaim their internal stability.\n\nBeyond its stress-balancing effects, Ashwagandha supports overall cognitive function, physical endurance, and systemic vitality. It helps maintain healthy cortisol levels and promotes restorative sleep, ensuring that your body and mind have the foundational support needed to recover and perform at an level. This versatile liquid formula is designed for rapid absorption and maximum bioavailability, providing the clean, plant-based support needed for long-term health.",
    amazonUrl: "https://amzn.to/4sL2TFU",
  },
  {
    id: "spirulina-powder",
    slug: "spirulina-powder",
    name: "Organic Spirulina Powder",
    category: "Detox",
    benefits: ["Nutrient Density", "Heavy Metal Detox", "Cellular Energy", "Immune Support", "Bioavailable Protein"],
    description: "One of the most nutrient-dense superfoods on the planet, prized for its exceptional concentration of vitamins, minerals, and complete plant-based protein.",
    detailedBenefits: "Spirulina is one of the most nutrient-dense superfoods on the planet, prized for its exceptional concentration of vitamins, minerals, and complete plant-based protein. This ancient cyanobacteria is a powerhouse of chlorophyll and phycocyanin, offering robust antioxidant support that helps protect cells from oxidative stress. Incorporating high-purity spirulina into your daily wellness methods provides a foundational surge of bioavailable nutrients that fuel your body's most critical biological processes.\n\nBeyond its nutritional profile, spirulina is a critical tool for systemic detoxification and long-term vitality. It is specifically valued for its ability to assist in the removal of heavy metals and other environmental toxins, helping to clarify the system and reveal radical energy. This organic powder is designed for maximum absorption, ensuring that your body receives the clean, plant-based power needed to maintain elite performance and systemic balance in any environment.",
    amazonUrl: "https://a.co/d/0hbiqapg",
  },
  {
    id: "barley-grass-juice-powder",
    slug: "barley-grass-juice-powder",
    name: "Organic Barley Grass Juice Powder",
    category: "Daily Essentials",
    benefits: ["Alkalizing Power", "Digestive Health", "High Nutrient Density", "Metabolic Support", "Pure Enzyme Extract"],
    description: "A premier, nutrient-dense superfood that offers an exceptional concentration of live enzymes, vitamins, and minerals.",
    detailedBenefits: "Barley grass juice powder is a premier, nutrient-dense superfood that offers an exceptional concentration of live enzymes, vitamins, and minerals. Our high-purity, organic powder is derived from young, nutrient-rich barley grass through a meticulous juicing and low-temperature drying process that preserves its vital biological activity. This foundational supplement provides a rapid surge of bioavailable nutrients, making it an indispensable tool for anyone seeking to optimize their physiological resilience and maintain peak energy levels throughout the day.\n\nBeyond its dense nutritional profile, barley grass juice powder is a critical component for promoting systemic balance and metabolic efficiency. It is rich in chlorophyll and powerful antioxidants that support the body's natural cleansing processes and help maintain a healthy internal environment. Regular inclusion of this vibrant green powder in your daily wellness methods helps fortify the immune system and supports long-term vitality, ensuring your body has the clean, plant-based fuel required for elite performance and sustained wellness.",
    amazonUrl: "https://amzn.to/3Pwc4eI",
  },
  {
    id: "magnesium-glycinate",
    slug: "magnesium-glycinate",
    name: "High-Absorption Magnesium Glycinate",
    category: "Daily Essentials",
    benefits: ["Muscle Relaxation", "Nervous System Support", "Sleep Quality", "Metabolic Balance", "High Bioavailability"],
    description: "A premium, chelated form of magnesium designed for maximum absorption and gentle digestive impact.",
    detailedBenefits: "Magnesium glycinate is a highly bioavailable form of magnesium, specifically chosen for its ability to support relaxation and deep, restorative sleep. It plays a critical role in hundreds of enzymatic reactions within the body, helping to soothe the nervous system, reduce muscle tension, and promote a sense of calm after high-intensity performance or a demanding day.\n\nOur premium magnesium formula is designed for rapid absorption and maximum efficacy, ensuring that your body receives the clean, foundational support it needs for systemic resilience. Unlike other forms of magnesium, glycinate is gentle on the digestive system, making it an ideal choice for daily inclusion in your wellness methods to maintain metabolic balance, cardiovascular health, and long-term vitality.",
    amazonUrl: "https://amzn.to/4uqIwPL",
  },
  {
    id: "nettle-tincture",
    slug: "nettle-tincture",
    name: "Organic Nettle Tincture",
    category: "Daily Essentials",
    benefits: ["Joint Support", "Inflammatory Response", "Systemic Resilience", "Vitality", "Pure Alcohol-Free Extract"],
    description: "A high-purity liquid extract traditionally used to support joint health and a healthy inflammatory response.",
    detailedBenefits: "Nettle is a powerhouse botanical traditionally used to support joint health, urinary tract function, and a healthy inflammatory response. Our alcohol-free tincture provides a concentrated dose of active compounds that help maintain vitality and balance. Whether you are navigating intense training or simply looking to maintain optimal daily health, taking nettle internally provides deep-level reinforcements to help your system stay resilient, energized, and balanced.\n\nBeyond its foundational benefits, nettle is a key component for those pursuing elite performance. It supports the body's natural recovery processes and helps sustain energy levels throughout the day. This versatile extract is designed for rapid absorption, providing the clean, plant-based support needed to reclaim your radical vitality. Frequently incorporated into long-term vitality methods, this potent extract offers comprehensive, systemic support for anyone looking to build a strong, thriving foundation for their overall well-being.",
    amazonUrl: "https://amzn.to/4b4z5Op",
  },
  {
    id: "micro-c-immune-power",
    slug: "micro-c-immune-power",
    name: "Micro-C Immune Power",
    category: "Immune",
    benefits: ["High-Potency Vitamin C", "Antioxidant Shield", "Collagen Support", "Bioflavonoid Complex", "Systemic Resilience"],
    description: "A premium, high-potency Vitamin C formula specifically engineered for peak immune performance and systemic antioxidant defense.",
    detailedBenefits: "Micro-C Immune Power is a foundational tool for those seeking elite-level immune support and systemic resilience. This high-potency formula delivers a concentrated dose of Vitamin C, a critical nutrient long-celebrated for its role in supporting the body’s natural defenses and promoting rapid cellular recovery. By providing the deep-level reinforcements needed to navigate modern environmental stressors, Micro-C helps ensure your immune system remains optimized and ready for peak performance.\n\nBeyond its core immune benefits, this formula is enhanced with a specialized blend of bioflavonoids, rose hips, and acerola fruit to maximize bioavailability and antioxidant power. It supports critical biological processes including collagen synthesis and metabolic balance, making it an indispensable part of a high-performance wellness method. Sourced for maximum purity and effectiveness, Micro-C Immune Power provides the clean, plant-based support required to maintain a strong, thriving foundation for your overall vitality.",
    amazonUrl: "https://amzn.to/4lm2TJK",
  },
  {
    id: "lysine-tincture",
    slug: "lysine-tincture",
    name: "Organic L-Lysine Tincture",
    category: "Immune",
    benefits: ["Immune Defense", "Tissue Repair", "Systemic Resilience", "Skin Health", "Pure Alcohol-Free Extract"],
    description: "An essential amino acid in liquid form designed for peak immune support and metabolic health.",
    detailedBenefits: "L-Lysine is an essential amino acid that plays a critical role in the maintenance of a high-performance immune system and the production of collagen. Our high-purity, alcohol-free liquid extract is formulated for rapid absorption, ensuring your body can immediately utilize this fundamental nutrient to fortify its natural defenses. It is a cornerstone for those seeking to maintain systemic resilience and support the health of skin and tissues during times of physiological stress.\n\nBeyond its immune-boosting properties, L-Lysine is vital for maintaining metabolic balance and supporting the body's natural recovery processes. This concentrated botanical formula provides the clean, plant-based power needed to sustain vitality and protect your system from environmental challenges. By incorporating L-Lysine into your daily wellness methods, you are building a robust foundation for long-term health and elite physiological performance.",
    amazonUrl: "https://amzn.to/40r7xg4",
  },
  {
    id: "cats-claw-tincture",
    slug: "cats-claw-tincture",
    name: "Organic Cat's Claw Tincture",
    category: "Immune",
    benefits: ["Immune Support", "Joint Health", "Systemic Resilience", "Antioxidant Support", "Pure Alcohol-Free Extract"],
    description: "A potent tropical botanical traditionally used for deep-level immune support and joint comfort.",
    detailedBenefits: "Cat’s claw is a powerful tropical botanical traditionally used for its remarkable ability to support the immune system and promote joint comfort. Our high-purity, alcohol-free liquid extract provides a concentrated dose of active compounds that help maintain systemic balance and fortify the body's natural defenses against modern stressors. It is an essential tool for those seeking to build a resilient foundation for long-term health.\n\nBeyond its immune benefits, cat’s claw is highly valued for its role in maintaining gut health and supporting a healthy inflammatory response. This versatile liquid formula is designed for rapid absorption, ensuring that your body receives the clean, plant-based power needed to sustain peak performance and systemic vitality. Frequently incorporated into elite wellness methods, this potent extract offers comprehensive support for your body's most critical biological processes.",
    amazonUrl: "https://amzn.to/4boXTj6",
  },
  {
    id: "liquid-melatonin",
    slug: "liquid-melatonin",
    name: "High-Purity Liquid Melatonin",
    category: "Neurological",
    benefits: ["Sleep Cycle Regulation", "Antioxidant Support", "Restorative Recovery", "Rapid Absorption", "Pure Alcohol-Free Formula"],
    description: "A high-purity liquid melatonin formula designed for rapid absorption and deep, restorative sleep recovery.",
    detailedBenefits: "Liquid melatonin is a foundational tool for those seeking to optimize their sleep architecture and accelerate systemic recovery. Our high-purity, alcohol-free liquid formula is specifically designed to support the body’s natural circadian rhythms, ensuring you can achieve deep, restorative sleep even in high-stress environments. By facilitating a more efficient transition into sleep, this concentrated extract helps reveal radical energy and mental clarity upon waking, making it an essential component of an elite performance method.\n\nBeyond its role in sleep regulation, melatonin is one of the body’s most potent endogenous antioxidants. It provides critical cellular protection against oxidative stress and supports the health of the nervous system. This versatile liquid formula ensures maximum bioavailability, bypassing the digestive hurdles of traditional tablets to deliver the clean, plant-based support needed to maintain long-term vitality and peak physiological performance.",
    amazonUrl: "https://amzn.to/3MW7SnW",
  },
  {
    id: "chaga-tincture",
    slug: "chaga-tincture",
    name: "Organic Chaga Tincture",
    category: "Immune",
    benefits: ["Antioxidant Defense", "Systemic Resilience", "Immune Support", "Rapid Absorption", "Pure Mushroom Extract"],
    description: "A premier adaptogenic fungus, often referred to as the 'King of Mushrooms' for its exceptional concentration of antioxidant compounds.",
    detailedBenefits: "Chaga is a premier adaptogenic fungus, often referred to as the 'King of Mushrooms' for its exceptional concentration of antioxidant compounds. Our high-purity, alcohol-free liquid extract provides a potent dose of superoxide dismutase (SOD) and betulinic acid, making it an essential tool for those seeking to fortify their system against oxidative stress and maintain peak physiological resilience in challenging environments.\n\nBeyond its antioxidant power, Chaga supports a healthy inflammatory response and overall immune function. It is a cornerstone for high-performance individuals looking to build a robust, thriving foundation for their long-term health and vitality. This concentrated liquid formula is designed for rapid absorption, providing the clean, plant-based support needed to reveal radical energy and sustain peak performance throughout your 90-day transformation method.",
    amazonUrl: "https://amzn.to/3No8rH0",
  },
  {
    id: "msm-formula",
    slug: "msm-formula",
    name: "High-Purity MSM",
    category: "Daily Essentials",
    benefits: ["Structural Integrity", "Joint Recovery", "Detox Support", "Skin Health", "Bioavailable Sulfur"],
    description: "A naturally occurring sulfur compound that serves as a fundamental building block for healthy joints, skin, and connective tissues.",
    detailedBenefits: "MSM (Methylsulfonylmethane) is a naturally occurring sulfur compound that serves as a fundamental building block for healthy joints, skin, and connective tissues. Our high-purity formula is specifically engineered to support structural integrity and accelerate recovery after intense physiological output. By providing a bioavailable source of sulfur, it assists in the production of collagen and keratin, which are vital for maintaining the resilience and elasticity of the body's foundational structures.\n\nIn addition to its structural benefits, MSM plays a critical role in systemic detoxification and antioxidant defense. It supports the body's natural cleansing processes and helps maintain a balanced inflammatory response, ensuring that your system remains lean and high-performing. Integrating MSM into your daily wellness method provides the deep-level reinforcements needed to reclaim your vitality and sustain peak performance throughout your transformation journey.",
    amazonUrl: "https://amzn.to/4bme54H",
  }
];
