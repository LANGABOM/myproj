"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  return <section className="auth-page page-width"><Link className="back-link" href="/#collection"><ArrowLeft size={16} /> Back to the collection</Link><div className="auth-card"><div className="auth-icon"><Sparkles size={25} /></div><div className="section-eyebrow">A LITTLE CLOSER TO HOME</div><h1>Make yourself at home.</h1><p>Log in to continue to checkout.<br />Your bag will be right where you left it.</p><form onSubmit={(event) => {
    event.preventDefault();
    if (!name.trim()) { setError("Please enter your name."); return; }
    login({ name: name.trim(), email: email.trim() });
    router.replace("/checkout");
  }}><label>Your name<input autoComplete="given-name" required maxLength={80} placeholder="Alex" value={name} onChange={(event) => setName(event.target.value)} /></label><label>Email address<input type="email" autoComplete="email" required maxLength={254} placeholder="alex@example.com" value={email} onChange={(event) => setEmail(event.target.value)} /></label>{error && <p role="alert" className="form-error">{error}</p>}<button className="button button-dark full-width" type="submit">Continue with demo login <ArrowRight size={17} /></button></form><div className="demo-notice"><strong>Just a little demo.</strong> Use any name and valid email format. No password is needed. This is a browser-only demo session, not real authentication. Please use made-up details.</div></div></section>;
}
