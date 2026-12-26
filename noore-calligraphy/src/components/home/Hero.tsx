import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[720px] items-center overflow-hidden bg-[#171713] px-6 text-white lg:min-h-[850px] lg:px-16">

      {/* Decorative background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(195,161,107,0.19),transparent_45%)]" />

      <div className="absolute right-[-100px] top-24 h-[500px] w-[500px] rounded-full border border-[#c3a16b]/20 lg:right-24 lg:h-[650px] lg:w-[650px]" />

      <div className="absolute right-[-55px] top-36 h-[410px] w-[410px] rounded-full border border-[#c3a16b]/20 lg:right-36 lg:h-[520px] lg:w-[520px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">

        <div className="max-w-2xl pt-20">

          <div className="mb-8 flex items-center gap-4">
            <span className="gold-line w-12" />
            <p className="text-xs uppercase tracking-[0.35em] text-[#c3a16b]">
              The Art of Sacred Expression
            </p>
          </div>

          <h1 className="font-editorial text-6xl leading-[1.08] font-normal md:text-7xl lg:text-8xl">
            Where Faith
            <br />
            Meets <span className="italic text-[#c3a16b]">Artistry.</span>
          </h1>

          <p className="mt-8 max-w-lg text-sm leading-8 text-white/60 md:text-base">
            Timeless Arabic calligraphy, thoughtfully crafted
            into exquisite pieces of art that bring beauty,
            meaning and serenity into your space.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">

            <Link
              href="/shop"
              className="group flex items-center gap-4 bg-[#c3a16b] px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#171713] transition hover:bg-[#ddc398]"
            >
              Explore Collection
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/about"
              className="border-b border-white/40 pb-2 text-xs uppercase tracking-[0.18em] text-white/80 hover:text-[#c3a16b]"
            >
              Discover Our Story
            </Link>

          </div>
        </div>

        <div className="relative hidden h-[520px] items-center justify-center lg:flex">
          <div className="absolute h-[430px] w-[330px] rotate-[-5deg] border border-[#c3a16b]/40 bg-[#28251e] p-4 shadow-2xl">
            <div className="flex h-full items-center justify-center border border-[#c3a16b]/30">
              <div className="text-center">
                <p dir="rtl" className="font-editorial text-7xl text-[#d4b77f]">
                  بسم الله
                </p>
                <div className="mx-auto mt-6 h-px w-20 bg-[#c3a16b]" />
                <p className="mt-5 text-[10px] tracking-[0.4em] text-[#d4b77f]/70">
                  SACRED EXPRESSION
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}