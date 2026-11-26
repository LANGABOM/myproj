"use client";

import { useMemo, useState } from "react";
import { ArrowDown, Search, SlidersHorizontal, X } from "lucide-react";
import { categories, products, type CategoryFilter } from "@/data/products";
import { ProductCard } from "./product-card";

export function ProductCatalog() {
  const [category, setCategory] = useState<CategoryFilter>("All objects");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const filtered = useMemo(() => {
    const result = products.filter((product) => (category === "All objects" || product.category === category) && `${product.name} ${product.category} ${product.color}`.toLowerCase().includes(query.toLowerCase().trim()));
    if (sort === "price-low") result.sort((a, b) => a.price - b.price);
    if (sort === "price-high") result.sort((a, b) => b.price - a.price);
    return result;
  }, [category, query, sort]);
  return <section id="collection" className="collection page-width">
    <div className="section-eyebrow"><span className="tiny-square" />THE CONSIDERED COLLECTION</div>
    <div className="collection-heading"><h2>Find your everyday favorite<span>.</span></h2><span className="collection-count">10 good things. Endless possibilities. <ArrowDown size={16} /></span></div>
    <div className="catalog-toolbar"><div className="category-tabs" aria-label="Product categories">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={category === item ? "active" : ""} aria-pressed={category === item}>{item}{item === "All objects" && <span>10</span>}</button>)}</div><div className="catalog-controls"><label className="search-box"><Search size={16} /><input aria-label="Search products" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find an object" />{query && <button onClick={() => setQuery("")} aria-label="Clear search"><X size={14} /></button>}</label><label className="sort-control"><SlidersHorizontal size={15} /><select aria-label="Sort products" value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div></div>
    <p className="results-count" aria-live="polite">Showing {filtered.length} {filtered.length === 1 ? "object" : "objects"}</p>
    {filtered.length ? <div className="product-grid">{filtered.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div> : <div className="empty-results"><Search size={28} /><h3>No objects found</h3><p>Try another search or explore the full collection.</p><button className="button button-dark" onClick={() => { setQuery(""); setCategory("All objects"); }}>View all objects</button></div>}
  </section>;
}
