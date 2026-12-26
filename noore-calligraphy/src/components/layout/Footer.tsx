import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#171713] px-6 py-16 text-white lg:px-16">

      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">

        <div>
          <h2 className="font-editorial text-4xl tracking-[0.2em] text-[#d2b47a]">
            NOORÉ
          </h2>

          <p className="mt-5 max-w-xs text-sm leading-7 text-white/50">
            Timeless Arabic calligraphy, thoughtfully crafted
            into meaningful works of art.
          </p>
        </div>

        <div>
          <h3 className="mb-6 font-editorial text-2xl text-[#d2b47a]">
            Explore
          </h3>

          <div className="flex flex-col gap-4 text-sm text-white/60">
            <Link href="/shop">Shop All</Link>
            <Link href="/collections">Collections</Link>
            <Link href="/about">Our Story</Link>
            <Link href="/contact">Contact Us</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-6 font-editorial text-2xl text-[#d2b47a]">
            Customer Care
          </h3>

          <div className="flex flex-col gap-4 text-sm text-white/60">
            <Link href="/shipping">Shipping Information</Link>
            <Link href="/returns">Returns & Exchanges</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
          </div>
        </div>

      </div>

      <div className="mx-auto mt-16 max-w-7xl border-t border-white/10 pt-8 text-center text-xs text-white/40">
        © © 2026 NOORÉ. All rights reserved.
      </div>

    </footer>
  );
}