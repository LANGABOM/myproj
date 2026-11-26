import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return <footer className="footer"><div className="page-width footer-top"><div><Link href="/" className="wordmark">form<span>&</span>field</Link><p>A little less, a little better.</p></div><div className="footer-links"><Link href="/#collection">Explore the collection <ArrowUpRight size={14} /></Link><Link href="/#story">Our philosophy <ArrowUpRight size={14} /></Link></div></div><div className="page-width footer-bottom"><span>© {new Date().getFullYear()} Form & Field</span><span>A demo store, made for everyday inspiration. No real purchases.</span><span>Thoughtfully put together.</span></div></footer>;
}
