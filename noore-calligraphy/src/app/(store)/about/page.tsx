
"use client";

import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowUpRight } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f5f1e8]">
      <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-[560px] items-center justify-center overflow-hidden bg-[#171713] px-6 text-center text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(195,161,107,0.16),transparent_65%)]" />

        <div className="relative z-10 max-w-3xl pt-20">
          <p className="mb-7 text-xs uppercase tracking-[0.4em] text-[#c3a16b]">
            The Story Behind NOORÉ
          </p>

          <h1 className="font-editorial text-6xl leading-tight md:text-8xl">
            More Than Art.
            <span className="block italic text-[#c3a16b]">
              A Reflection of Faith.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/60">
            We believe that meaningful art does more than decorate a space.
            It creates a connection between beauty, faith and everyday life.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2 lg:items-center lg:px-12">
        <div className="relative flex aspect-[4/5] items-center justify-center bg-[#29251d] p-10">
          <div className="absolute inset-6 border border-[#c3a16b]/30" />

          <div className="flex h-[75%] w-[75%] items-center justify-center border-[10px] border-[#a17c45] bg-[#e9dfca] p-4 shadow-2xl">
            <div className="flex h-full w-full items-center justify-center border border-[#a17c45]/40">
              <span dir="rtl" className="font-editorial text-6xl text-[#72552f]">
                نور
              </span>
            </div>
          </div>
        </div>

        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            Our Story
          </p>

          <h2 className="font-editorial text-5xl leading-tight md:text-6xl">
            Where Faith Meets Timeless Artistry
          </h2>

          <div className="mt-7 space-y-5 text-sm leading-8 text-[#777064]">
            <p>
              NOORÉ was created around a simple belief: the beauty of Islamic
              calligraphy deserves a meaningful place in the spaces we live in.
            </p>

            <p>
              Inspired by sacred words, traditional artistic expression and
              timeless design, we bring together carefully composed artwork
              that celebrates faith and beauty.
            </p>

            <p>
              Every piece is intended to be more than a decorative element.
              It is a reminder of the words, values and inspiration that
              matter most.
            </p>
          </div>

          <Link
            href="/shop"
            className="mt-9 inline-flex cursor-pointer items-center gap-4 border-b border-[#c3a16b] pb-3 text-xs uppercase tracking-[0.2em] transition hover:text-[#a17c45]"
          >
            Discover Our Artwork
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="bg-[#eae4d8] px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            What Defines Us
          </p>

          <h2 className="font-editorial text-5xl md:text-6xl">
            Our Philosophy
          </h2>

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Meaning",
                description:
                  "Every composition begins with words that carry purpose, beauty and significance.",
              },
              {
                number: "02",
                title: "Craftsmanship",
                description:
                  "We value thoughtful presentation, refined details and the art of composition.",
              },
              {
                number: "03",
                title: "Timelessness",
                description:
                  "Our vision is to create artwork that feels meaningful today and for years to come.",
              },
            ].map((item) => (
              <div key={item.number} className="border-t border-[#c3a16b]/50 pt-7">
                <p className="text-xs tracking-[0.3em] text-[#a17c45]">
                  {item.number}
                </p>

                <h3 className="mt-5 font-editorial text-4xl">
                  {item.title}
                </h3>

                <p className="mx-auto mt-5 max-w-xs text-sm leading-7 text-[#777064]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND STATEMENT */}
      <section className="bg-[#171713] px-6 py-28 text-center text-white">
        <p className="mb-7 text-xs uppercase tracking-[0.35em] text-[#c3a16b]">
          NOORÉ — The Art of Sacred Expression
        </p>

        <h2 className="mx-auto max-w-4xl font-editorial text-5xl leading-tight md:text-7xl">
          Let Your Space Reflect
          <span className="block italic text-[#c3a16b]">
            What Matters Most.
          </span>
        </h2>

        <Link
          href="/shop"
          className="mt-10 inline-flex cursor-pointer items-center gap-4 border border-[#c3a16b]/60 px-8 py-4 text-xs uppercase tracking-[0.2em] transition hover:bg-[#c3a16b] hover:text-[#171713]"
        >
          Explore The Collection
          <ArrowUpRight size={17} />
        </Link>
      </section>

      <Footer />
    </main>
  );
}
