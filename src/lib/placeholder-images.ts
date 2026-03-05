export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = [
  {
    "id": "hero-lifestyle",
    "description": "Athletic person training in a dark modern gym environment",
    "imageUrl": "https://picsum.photos/seed/vc-hero/1200/800",
    "imageHint": "fitness athlete"
  },
  {
    "id": "supplement-protein",
    "description": "Premium whey protein isolate container",
    "imageUrl": "https://picsum.photos/seed/vc-protein/600/600",
    "imageHint": "protein powder"
  },
  {
    "id": "supplement-vitamins",
    "description": "Daily multivitamin complex bottle",
    "imageUrl": "https://picsum.photos/seed/vc-vitamins/600/600",
    "imageHint": "vitamin supplements"
  },
  {
    "id": "supplement-preworkout",
    "description": "Energy-boosting pre-workout supplement",
    "imageUrl": "https://picsum.photos/seed/vc-pre/600/600",
    "imageHint": "energy drink"
  },
  {
    "id": "offer-bundle",
    "description": "A set of fitness supplements bundled together",
    "imageUrl": "https://picsum.photos/seed/vc-bundle/800/600",
    "imageHint": "supplement stack"
  },
  {
    "id": "about-mission",
    "description": "Scientific lab setting focusing on health innovation",
    "imageUrl": "https://picsum.photos/seed/vc-about/1000/600",
    "imageHint": "science lab"
  }
];

export function getPlaceholderImage(id: string): ImagePlaceholder {
  const found = PlaceHolderImages.find((img) => img.id === id);
  if (!found) {
    // Return a safe fallback to prevent crashes
    return {
      id: 'fallback',
      description: 'Placeholder image',
      imageUrl: `https://picsum.photos/seed/${id}/800/600`,
      imageHint: 'fitness'
    };
  }
  return found;
}
