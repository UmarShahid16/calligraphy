"use client";

import { useCartStore } from "../../store/cart-store";
import Link from "next/link";
import { useState } from "react";
import { Menu, ShoppingBag, Search, X } from "lucide-react";

export default function Navbar() {

  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const cartCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <header className="absolute top-0 z-50 w-full border-b border-white/10">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">

        <Link href="/" className="font-editorial text-3xl tracking-[0.2em] text-[#e8d5ae]">
          NOORÉ
        </Link>

        <div className="hidden items-center gap-9 text-xs uppercase tracking-[0.2em] text-white/80 md:flex">
          <Link href="/" className="hover:text-[#c3a16b]">Home</Link>
          <Link href="/collections" className="hover:text-[#c3a16b]">Collections</Link>
          <Link href="/shop" className="hover:text-[#c3a16b]">Shop</Link>
          <Link href="/about" className="hover:text-[#c3a16b]">Our Story</Link>
          <Link href="/contact" className="hover:text-[#c3a16b]">Contact</Link>
        </div>

        <div className="flex items-center gap-5 text-white">
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Open search"
            className="cursor-pointer"
          >
            <Search size={19} strokeWidth={1.4} />
          </button>

          <Link href="/cart" aria-label="Shopping bag" className="relative">
            <ShoppingBag size={19} strokeWidth={1.4} />

            {cartCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#c3a16b] px-1 text-[10px] font-semibold text-[#171713]">
                {cartCount}
              </span>
            )}
          </Link>

          <button className="md:hidden" aria-label="Open menu">
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {searchOpen && (
  <div className="fixed inset-0 z-[100] flex items-start justify-center bg-[#171713]/95 px-6 pt-32">

    <button
      onClick={() => setSearchOpen(false)}
      className="absolute right-8 top-8 cursor-pointer text-white"
      aria-label="Close search"
    >
      <X size={25} />
    </button>

    <div className="w-full max-w-2xl">
      <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#c3a16b]">
        Discover NOORÉ
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (search.trim()) {
            window.location.href = `/shop?search=${encodeURIComponent(search)}`;
          }
        }}
        className="flex items-center border-b border-[#c3a16b]/50 pb-4"
      >
        <Search className="mr-4 text-[#c3a16b]" size={22} />

        <input
          autoFocus
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search artwork..."
          className="w-full bg-transparent text-xl text-white outline-none placeholder:text-white/40"
        />

        <button
          type="submit"
          className="cursor-pointer text-xs uppercase tracking-widest text-[#c3a16b]"
        >
          Search
        </button>
      </form>

      <p className="mt-5 text-xs text-white/40">
        Search for calligraphy, Quranic verses and sacred artwork.
      </p>
    </div>
  </div>
)}

    </header>
  );
}