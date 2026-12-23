"use client";

import { useState } from "react";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";

const links = [
  { href: "/marketplace", label: "Marketplace" },
  { href: "/academy", label: "Academy" },
  { href: "/community", label: "Community" },
  { href: "/events", label: "Events" },
  { href: "/earn", label: "Earn" },
  { href: "/resources", label: "Guides" },
  { href: "/invest", label: "Invest" },
];

export default function Navbar() {
  const { count } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 text-slate-900 shadow-sm backdrop-blur">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <Link href="/" className="shrink-0" onClick={() => setMenuOpen(false)}>
          <span className="block text-2xl font-black tracking-tight text-slate-950">
            H<span className="text-emerald-600">n</span>C
          </span>
          <span className="block text-[9px] font-bold tracking-[0.22em] text-slate-500">
            HANGOUTSNCHILL
          </span>
        </Link>

        <div className="hidden items-center gap-5 text-sm font-semibold text-slate-700 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-emerald-700">
              {link.label}
            </Link>
          ))}
          <Link href="/dashboard/wishlist" className="whitespace-nowrap text-rose-600 hover:text-rose-700">
            Wishlist ({count})
          </Link>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <Link href="/auth/login" className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold hover:border-emerald-600 hover:text-emerald-700">
            Login
          </Link>
          <Link href="/auth/signup" className="rounded-full bg-emerald-700 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-800">
            Join Free
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="hnc-mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {menuOpen && (
        <div id="hnc-mobile-navigation" className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-800"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/dashboard/wishlist" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 font-semibold text-rose-600 hover:bg-rose-50">
              Wishlist ({count})
            </Link>
            <div className="mt-2 flex gap-3 border-t border-slate-200 pt-4 sm:hidden">
              <Link href="/auth/login" onClick={() => setMenuOpen(false)} className="flex-1 rounded-full border border-slate-300 px-4 py-3 text-center font-semibold">
                Login
              </Link>
              <Link href="/auth/signup" onClick={() => setMenuOpen(false)} className="flex-1 rounded-full bg-emerald-700 px-4 py-3 text-center font-bold text-white">
                Join Free
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
