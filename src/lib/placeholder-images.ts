export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = [
  {
    "id": "brand-logo",
    "description": "VC Health Brand Logo - Minimalist Wellness Icon",
    "imageUrl": "https://picsum.photos/seed/vchealth-logo/400/400",
    "imageHint": "minimalist logo"
  },
  {
    "id": "hero-medical",
    "description": "Elite fitness transformation and wellness environment",
    "imageUrl": "https://picsum.photos/seed/vch-hero-black/1200/800",
    "imageHint": "fitness training"
  },
  {
    "id": "supp-propolis",
    "description": "High purity propolis tincture bottle",
    "imageUrl": "https://picsum.photos/seed/herbal-tincture-1/600/600",
    "imageHint": "tincture bottle"
  },
  {
    "id": "supp-goldenseal",
    "description": "Premium goldenseal tincture bottle",
    "imageUrl": "https://picsum.photos/seed/herbal-tincture-2/600/600",
    "imageHint": "herbal extract"
  },
  {
    "id": "about-mission",
    "description": "Natural healing and elite performance philosophy",
    "imageUrl": "https://picsum.photos/seed/vch-performance/1000/600",
    "imageHint": "athlete power"
  },
  {
    "id": "offer-bundle",
    "description": "The from BLOAT to the GOAT 90-day protocol results",
    "imageUrl": "https://picsum.photos/seed/transformation-results/800/600",
    "imageHint": "fitness results"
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