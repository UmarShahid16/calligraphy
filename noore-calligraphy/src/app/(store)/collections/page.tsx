
"use client";

import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowUpRight } from "lucide-react";

const collections = [
  {
    id: 1,
    name: "Asma ul Husna",
    subtitle: "The 99 Beautiful Names",
    description: "Explore timeless artwork inspired by the beautiful names of Allah.",
    artwork: "أسماء الله الحسنى",
    color: "#29251d",
    count: "12 Artworks",
  },
  {
    id: 2,
    name: "Quranic Verses",
    subtitle: "Words of Divine Wisdom",
    description: "Sacred verses transformed into elegant calligraphic compositions.",
    artwork: "آية الكرسي",
    color: "#353025",
    count: "08 Artworks",
  },
  {
    id: 3,
    name: "Bismillah Collection",
    subtitle: "A Beautiful Beginning",
    description: "Celebrate every beginning with the timeless beauty of Bismillah.",
    artwork: "بسم الله",
    color: "#29261f",
    count: "06 Artworks",
  },
  {
    id: 4,
    name: "Modern Islamic Art",
    subtitle: "Tradition Meets Modernity",
    description: "Contemporary interpretations of traditional Islamic calligraphy.",
    artwork: "نور",
    color: "#403326",
    count: "10 Artworks",
  },
];

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-[#f5f1e8]">
      <Navbar />

      <section className="relative flex min-h-[430px] items-center justify-center overflow-hidden bg-[#171713] px-6 text-center text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(195,161,107,0.16),transparent_65%)]" />

        <div className="relative z-10 pt-20">
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-[#c3a16b]">
            Discover Our Art
          </p>

          <h1 className="font-editorial text-6xl md:text-8xl">
            Curated <span className="italic text-[#c3a16b]">Collections.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/60">
            A collection of meaningful expressions, bringing together
            faith, craftsmanship and timeless beauty.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            Explore Our Categories
          </p>

          <h2 className="font-editorial text-5xl md:text-6xl">
            The Art of Expression
          </h2>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          {collections.map((collection) => (
            <article key={collection.id} className="group">
              <div
                className="relative flex aspect-[5/4] items-center justify-center overflow-hidden"
                style={{ backgroundColor: collection.color }}
              >
                <div className="absolute inset-6 border border-[#c3a16b]/30" />

                <div className="flex h-[70%] w-[65%] items-center justify-center border-[9px] border-[#a17c45] bg-[#e9dfca] p-4 shadow-2xl transition duration-700 group-hover:scale-105">
                  <div className="flex h-full w-full items-center justify-center border border-[#a17c45]/40">
                    <p
                      dir="rtl"
                      className="font-editorial text-4xl text-[#72552f] md:text-5xl"
                    >
                      {collection.artwork}
                    </p>
                  </div>
                </div>

                <span className="absolute bottom-8 left-8 text-[9px] tracking-[0.3em] text-white/50">
                  NOORÉ COLLECTION
                </span>
              </div>

              <div className="pt-6">
                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#a17c45]">
                  {collection.count}
                </p>

                <h3 className="font-editorial text-4xl">
                  {collection.name}
                </h3>

                <p className="mt-2 text-xs uppercase tracking-wider text-[#a17c45]">
                  {collection.subtitle}
                </p>

                <p className="mt-4 max-w-md text-sm leading-7 text-[#777064]">
                  {collection.description}
                </p>

                <Link
                  href={`/shop?category=${encodeURIComponent(
                    collection.id === 1
                      ? "Asma ul Husna"
                      : collection.id === 2
                      ? "Quranic Verses"
                      : collection.id === 3
                      ? "Bismillah"
                      : "Modern Islamic Art"
                  )}`}
                  className="mt-6 inline-flex cursor-pointer items-center gap-3 border-b border-[#c3a16b] pb-2 text-[10px] uppercase tracking-[0.2em] transition hover:text-[#a17c45]"
                >
                  Explore Collection
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
