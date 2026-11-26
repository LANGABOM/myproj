"use client";

import { Plus } from "lucide-react";
import { productImage } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useCartStore } from "@/stores/cart-store";
import type { Product } from "@/types";

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const addItem = useCartStore((state) => state.addItem);
  return <article className="product-card" style={{ animationDelay: `${Math.min(index, 3) * 65}ms` }}>
    <div className={`product-image product-tone-${index % 4}`}>
      <img src={productImage(product.image)} alt={`${product.name} in ${product.color}`} loading="lazy" />
      {product.badge && <span className={`product-badge ${product.badge === "New" ? "badge-new" : ""}`}>{product.badge}</span>}
      <button className="add-button" onClick={() => addItem(product.id)} aria-label={`Add ${product.name} to bag`}><Plus size={20} /><span>Add to bag</span></button>
    </div>
    <div className="product-info"><div><h3>{product.name}</h3><p>{product.color}</p></div><span className="product-price">{formatPrice(product.price)}</span></div>
    <p className="product-description">{product.description}</p>
  </article>;
}
