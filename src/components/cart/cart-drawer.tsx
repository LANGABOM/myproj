"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X, Truck } from "lucide-react";
import { getProduct, productImage } from "@/data/products";
import { FREE_SHIPPING_THRESHOLD, formatPrice, getShipping } from "@/lib/format";
import { useCartStore, selectCartCount, selectSubtotal } from "@/stores/cart-store";

export function CartDrawer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { items, isOpen, closeCart, setQuantity, removeItem } = useCartStore();
  const subtotal = useCartStore(selectSubtotal);
  const count = useCartStore(selectCartCount);
  useEffect(() => {
    if (isOpen) dialog.current?.showModal();
    else dialog.current?.close();
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [isOpen]);
  return <dialog ref={dialog} className="cart-dialog" onCancel={closeCart} onClick={(event) => { if (event.target === event.currentTarget) closeCart(); }} aria-labelledby="cart-title">
    <div className="cart-panel"><div className="cart-heading"><h2 id="cart-title">Your bag <span>({count})</span></h2><button className="icon-button" onClick={closeCart} aria-label="Close bag"><X /></button></div>
      {items.length === 0 ? <div className="empty-cart"><ShoppingBag size={42} strokeWidth={1} /><h3>Room for something good.</h3><p>Your next everyday favorite is waiting.</p><button className="button button-dark" onClick={closeCart}>Keep exploring <ArrowRight size={16} /></button></div> : <>
        <div className="shipping-progress"><p><Truck size={17} />{subtotal >= FREE_SHIPPING_THRESHOLD ? "Your order ships for free!" : <>You’re {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} away from free shipping.</>}</p><div className="progress-track"><div style={{ width: `${Math.min(100, subtotal / FREE_SHIPPING_THRESHOLD * 100)}%` }} /></div></div>
        <div className="cart-items">{items.map((item) => {
          const product = getProduct(item.productId);
          if (!product) return null;
          return <article className="cart-item" key={product.id}><img src={productImage(product.image, 200)} alt={product.name} /><div className="cart-item-info"><h3>{product.name}</h3><p>{product.color}</p><div className="quantity-control"><button onClick={() => setQuantity(product.id, item.quantity - 1)} disabled={item.quantity <= 1} aria-label={`Decrease ${product.name} quantity`}><Minus size={13} /></button><span aria-label="Quantity">{item.quantity}</span><button onClick={() => setQuantity(product.id, item.quantity + 1)} disabled={item.quantity >= 99} aria-label={`Increase ${product.name} quantity`}><Plus size={13} /></button></div></div><div className="cart-item-end"><strong>{formatPrice(product.price * item.quantity)}</strong><button className="icon-button" onClick={() => removeItem(product.id)} aria-label={`Remove ${product.name}`}><Trash2 size={16} /></button></div></article>;
        })}</div>
        <div className="cart-summary"><div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div><span>Shipping</span><span>{getShipping(subtotal) === 0 ? "On us" : formatPrice(getShipping(subtotal))}</span></div><div className="cart-total"><span>Total</span><strong>{formatPrice(subtotal + getShipping(subtotal))}</strong></div><Link href="/checkout" className="button button-dark full-width" onClick={closeCart}>Continue to checkout <ArrowRight size={17} /></Link><p className="cart-footnote">Demo checkout · Login required · No real payments</p></div>
      </>}
    </div>
  </dialog>;
}
