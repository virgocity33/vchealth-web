export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = [
  {
    "id": "hero-medical",
    "description": "Clean, bright wellness environment with fresh fruits and herbs",
    "imageUrl": "https://picsum.photos/seed/mm-hero/1200/800",
    "imageHint": "wellness nature"
  },
  {
    "id": "supp-b12",
    "description": "Liquid B12 supplement bottle",
    "imageUrl": "https://picsum.photos/seed/mm-b12/600/600",
    "imageHint": "medicine bottle"
  },
  {
    "id": "supp-zinc",
    "description": "Liquid Zinc Sulfate supplement",
    "imageUrl": "https://picsum.photos/seed/mm-zinc/600/600",
    "imageHint": "herbal drop"
  },
  {
    "id": "supp-micro-c",
    "description": "Vitamin C capsules with Rose Hips",
    "imageUrl": "https://picsum.photos/seed/mm-microc/600/600",
    "imageHint": "vitamin capsules"
  },
  {
    "id": "supp-lemon-balm",
    "description": "Herbal lemon balm extract",
    "imageUrl": "https://picsum.photos/seed/mm-lemon/600/600",
    "imageHint": "herbal extract"
  },
  {
    "id": "about-mission",
    "description": "Natural healing ingredients and fresh herbs",
    "imageUrl": "https://picsum.photos/seed/mm-about/1000/600",
    "imageHint": "herbal medicine"
  },
  {
    "id": "offer-bundle",
    "description": "A collection of pure liquid supplements",
    "imageUrl": "https://picsum.photos/seed/mm-bundle/800/600",
    "imageHint": "supplement bottles"
  }
];

export function getPlaceholderImage(id: string): ImagePlaceholder {
  const found = PlaceHolderImages.find((img) => img.id === id);
  if (!found) {
    return {
      id: 'fallback',
      description: 'Placeholder image',
      imageUrl: `https://picsum.photos/seed/${id}/800/600`,
      imageHint: 'wellness'
    };
  }
  return found;
}
