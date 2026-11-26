"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, PackageCheck, ShoppingBag } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { selectSubtotal, useCartStore } from "@/stores/cart-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { getProduct, productImage } from "@/data/products";
import { formatPrice, getShipping } from "@/lib/format";

export default function CheckoutPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const user = useAuthStore((state) => state.user);
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const subtotal = useCartStore(selectSubtotal);
  const [complete, setComplete] = useState(false);
  useEffect(() => { if (hydrated && !user) router.replace("/login"); }, [hydrated, user, router]);
  if (!hydrated || !user) return <div className="status-page" role="status">Getting things ready…</div>;
  if (complete) return <section className="status-page"><div className="success-icon"><Check size={30} /></div><div className="section-eyebrow">LOOKING GOOD, {user.name.toUpperCase()}</div><h1>A little good is on its way.</h1><p>Your demo order is complete. No payment was taken,<br />and no real order will be shipped.</p><Link href="/" className="button button-dark">Back to the good things <ArrowRight size={17} /></Link></section>;
  if (!items.length) return <section className="status-page"><ShoppingBag size={40} strokeWidth={1} /><h1>Your bag is taking a breather.</h1><p>Add a few favorites before checking out.</p><Link href="/#collection" className="button button-dark">Explore the collection <ArrowRight size={17} /></Link></section>;
  return <section className="checkout-page page-width"><Link href="/#collection" className="back-link"><ArrowLeft size={16} /> Continue shopping</Link><div className="section-eyebrow">THE FINISHING TOUCH</div><h1>Almost yours.</h1><p className="checkout-intro">Welcome, {user.name}. Let’s get your good things together.</p><div className="checkout-grid"><form className="checkout-form" onSubmit={(event) => { event.preventDefault(); if (!useAuthStore.getState().user) { router.replace("/login"); return; } if (!useCartStore.getState().items.length) return; setComplete(true); clearCart(); }}><div className="checkout-section-heading"><span>01</span><h2>Delivery details</h2></div><p className="muted">This is a demo. Please use fictional delivery details.</p><div className="form-row"><label>Full name<input required maxLength={100} defaultValue={user.name} autoComplete="off" /></label><label>Email address<input type="email" required defaultValue={user.email} autoComplete="off" /></label></div><label>Street address<input required pattern=".*\S.*" maxLength={200} placeholder="123 Example Street" autoComplete="off" /></label><div className="form-row"><label>City<input required pattern=".*\S.*" maxLength={100} placeholder="Sample City" autoComplete="off" /></label><label>Postal code<input required pattern=".*\S.*" maxLength={20} placeholder="12345" autoComplete="off" /></label></div><label>Country<select required defaultValue="South Africa"><option>South Africa</option><option>United States</option><option>United Kingdom</option><option>Australia</option><option>Canada</option></select></label><div className="checkout-section-heading"><span>02</span><h2>Payment</h2></div><div className="demo-payment"><PackageCheck size={22} /><div><strong>Demo payment</strong><p>No card details. No charges. Just a preview of the experience.</p></div><Check size={18} /></div><button type="submit" className="button button-dark full-width">Place demo order · {formatPrice(subtotal + getShipping(subtotal))}<ArrowRight size={17} /></button></form><aside className="order-summary"><h2>The good things in your bag</h2>{items.map((item) => {
    const product = getProduct(item.productId);
    return product ? <div key={product.id} className="order-item"><img src={productImage(product.image, 150)} alt={product.name} /><div><h3>{product.name}</h3><p>{product.color} · Qty {item.quantity}</p></div><strong>{formatPrice(product.price * item.quantity)}</strong></div> : null;
  })}<div className="order-totals"><div><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div><div><span>Shipping</span><span>{getShipping(subtotal) === 0 ? "On us" : formatPrice(getShipping(subtotal))}</span></div><div className="cart-total"><strong>Total (USD)</strong><strong>{formatPrice(subtotal + getShipping(subtotal))}</strong></div></div><p className="cart-footnote">Demo prices are final. No additional taxes or charges.</p></aside></div></section>;
}
