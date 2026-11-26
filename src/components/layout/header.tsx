"use client";

import Link from "next/link";
import { ArrowUpRight, ShoppingBag, UserRound } from "lucide-react";
import { useCartStore, selectCartCount } from "@/stores/cart-store";
import { useAuthStore } from "@/stores/auth-store";
import { useHydrated } from "@/hooks/use-hydrated";

export function Header() {
  const count = useCartStore(selectCartCount);
  const openCart = useCartStore((state) => state.openCart);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const hydrated = useHydrated();
  return <>
    <div className="announcement">Good things, thoughtfully chosen. <span>Free shipping on orders $150+</span><ArrowUpRight size={13} /></div>
    <header className="header page-width">
      <Link href="/" className="wordmark" aria-label="Form and Field home">form<span>&</span>field<span className="brand-dot">®</span></Link>
      <nav className="main-nav" aria-label="Main navigation"><Link href="/#collection">Shop all</Link><Link href="/#story">Our philosophy</Link><span className="nav-note">Objects for everyday living</span></nav>
      <div className="header-actions">{hydrated && user ? <button className="account-button" onClick={logout} title="Sign out"><UserRound size={18} /><span>Sign out</span></button> : <Link className="account-button" href="/login"><UserRound size={18} /><span>Log in</span></Link>}<button className="bag-button" onClick={openCart} aria-label={`Open shopping bag, ${hydrated ? count : 0} items`}><ShoppingBag size={19} /><span className="bag-label">Bag</span><span className="bag-count">{hydrated ? count : 0}</span></button></div>
    </header>
  </>;
}
