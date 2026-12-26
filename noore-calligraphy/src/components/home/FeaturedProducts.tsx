import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const products = [
  {
    id: 1,
    name: "The Divine Names",
    category: "Asma ul Husna",
    price: "PKR 18,500",
    artwork: "الله",
    background: "bg-[#29271f]",
  },
  {
    id: 2,
    name: "Ayatul Kursi",
    category: "Quranic Collection",
    price: "PKR 24,500",
    artwork: "آية الكرسي",
    background: "bg-[#333027]",
  },
  {
    id: 3,
    name: "Bismillah",
    category: "Sacred Expressions",
    price: "PKR 16,500",
    artwork: "بسم الله",
    background: "bg-[#27251f]",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-[#eee8dc] px-6 py-24 lg:px-16">

      <div className="mx-auto max-w-7xl">

        <div className="mb-14 flex items-end justify-between">

          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
              Curated For You
            </p>

            <h2 className="font-editorial text-5xl md:text-6xl">
              Selected Artworks
            </h2>
          </div>

          <Link
            href="/shop"
            className="hidden items-center gap-2 text-xs uppercase tracking-widest text-[#725b36] hover:text-black sm:flex"
          >
            View All
            <ArrowUpRight size={16} />
          </Link>

        </div>

        <div className="grid gap-8 md:grid-cols-3">

          {products.map((product) => (
            <div key={product.id} className="group">

              <div className={`relative flex aspect-[4/5] items-center justify-center overflow-hidden ${product.background}`}>

                <div className="absolute inset-5 border border-[#c3a16b]/30" />

                <div className="relative flex h-[72%] w-[65%] items-center justify-center border-[8px] border-[#a17c45] bg-[#e8dfcc] shadow-2xl transition-transform duration-700 group-hover:scale-[1.04]">

                  <div className="flex h-full w-full items-center justify-center border border-[#a17c45]/50">
                    <p dir="rtl" className="font-editorial text-5xl text-[#72552f]">
                      {product.artwork}
                    </p>
                  </div>

                </div>

                <span className="absolute bottom-8 left-8 text-[10px] uppercase tracking-[0.3em] text-white/60">
                  NOORÉ COLLECTION
                </span>

              </div>

              <div className="flex items-start justify-between pt-5">

                <div>
                  <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#a17c45]">
                    {product.category}
                  </p>

                  <h3 className="font-editorial text-3xl">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm text-[#777064]">
                    {product.price}
                  </p>
                </div>

                <Link
                  href={`/product/${product.id}`}
                  aria-label={`View ${product.name}`}
                  className="mt-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#c3a16b]/50 transition hover:bg-[#171713] hover:text-white"
                >
                  <ArrowUpRight size={18} />
                </Link>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}