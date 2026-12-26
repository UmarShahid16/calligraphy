import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BrandStory() {
  return (
    <section className="bg-[#f5f1e8] px-6 py-28 lg:px-16">

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        <div className="relative flex min-h-[430px] items-center justify-center bg-[#242219] p-10">

          <div className="absolute inset-6 border border-[#c3a16b]/40" />

          <div className="relative text-center">
            <p dir="rtl" className="font-editorial text-7xl text-[#d2b47a]">
              نور
            </p>

            <div className="gold-line mx-auto my-7 w-16" />

            <p className="text-xs tracking-[0.4em] text-[#d2b47a]">
              ART • FAITH • HERITAGE
            </p>
          </div>

        </div>

        <div>

          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            The Story Behind The Art
          </p>

          <h2 className="font-editorial text-5xl leading-tight md:text-6xl">
            Preserving Tradition,
            <span className="italic text-[#a17c45]"> Creating Legacy.</span>
          </h2>

          <p className="mt-7 text-sm leading-8 text-[#777064]">
            Every piece tells a story. Inspired by the timeless
            beauty of Arabic calligraphy, our artworks bring
            together heritage, craftsmanship and contemporary
            design.
          </p>

          <Link
            href="/about"
            className="mt-9 inline-flex items-center gap-4 border-b border-[#a17c45] pb-3 text-xs uppercase tracking-[0.2em] hover:text-[#a17c45]"
          >
            Discover Our Story
            <ArrowRight size={16} />
          </Link>

        </div>

      </div>
    </section>
  );
}