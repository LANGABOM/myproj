import type { Product } from "@/types";

// Replace this module with a product repository when connecting a backend.
export const products: Product[] = [
  { id: "arc-lamp", name: "Arc table lamp", category: "Lighting", description: "A little warmth for your favorite corner.", price: 89, color: "Butter yellow", badge: "Bestseller", image: "photo-1507473885765-e6ed057f782c" },
  { id: "everyday-chair", name: "The everyday chair", category: "Furniture", description: "An inviting seat with timeless, natural lines.", price: 245, color: "Natural oak", image: "photo-1598300042247-d088f8ab3a91" },
  { id: "forma-vase", name: "Forma ceramic vase", category: "Objects", description: "Sculptural stoneware, with or without flowers.", price: 38, color: "Warm sand", badge: "New", image: "photo-1578500494198-246f612d3b3d" },
  { id: "linen-throw", name: "Sunday linen throw", category: "Textiles", description: "For slow mornings and softer evenings.", price: 64, color: "Oatmeal", image: "photo-1600369671236-e74521d4b6ad" },
  { id: "oak-table", name: "Pebble side table", category: "Furniture", description: "A small companion for your daily rituals.", price: 129, color: "Honey oak", image: "photo-1499933374294-4584851497cc" },
  { id: "ceramic-cup", name: "Morning ritual mug", category: "Objects", description: "Your everyday cup, made a little more special.", price: 24, color: "Chalk", badge: "Bestseller", image: "photo-1514228742587-6b1558fcca3d" },
  { id: "pendant", name: "Paper moon pendant", category: "Lighting", description: "Gentle, diffused light with an airy silhouette.", price: 115, color: "Soft white", image: "photo-1507473885765-e6ed057f782c" },
  { id: "cushion", name: "Loop cushion", category: "Textiles", description: "An extra layer of texture for settling in.", price: 42, color: "Sage", badge: "New", image: "photo-1584100936595-c0654b55a2e2" },
  { id: "wood-bowl", name: "Gather wooden bowl", category: "Objects", description: "A natural home for little everyday treasures.", price: 32, color: "Acacia", image: "photo-1490312278390-ab64016e0aa9" },
  { id: "lounge-chair", name: "Slow days lounge chair", category: "Furniture", description: "Consider this your invitation to stay a while.", price: 320, color: "Cream", image: "photo-1567538096630-e0c55bd6374c" },
];

export const categories = ["All objects", "Lighting", "Furniture", "Objects", "Textiles"] as const;
export type CategoryFilter = (typeof categories)[number];
export const productImage = (image: string, width = 700) =>
  `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`;
export const getProduct = (id: string) => products.find((product) => product.id === id);
