
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const collections = [
  {
    name: "Asma ul Husna",
    subtitle: "The Beautiful Names",
    symbol: "الله",
    number: "01",
  },
  {
    name: "Quranic Verses",
    subtitle: "Words of Divine Wisdom",
    symbol: "القرآن",
    number: "02",
  },
  {
    name: "Bismillah",
    subtitle: "The Beginning of Everything",
    symbol: "بسم الله",
    number: "03",
  },
  {
    name: "Modern Islamic Art",
    subtitle: "Tradition Reimagined",
    symbol: "فن",
    number: "04",
  },
];

export default function Collections() {
  return (
    <section className="bg-[#f5f1e8] px-6 py-24 lg:px-16">
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
              Explore Our World
            </p>

            <h2 className="font-editorial text-5xl md:text-6xl">
              Art With Meaning
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#777064]">
            Discover meaningful expressions of faith,
            transformed into timeless works of art.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {collections.map((item) => (
            <Link
              key={item.number}
              href={`/shop?category=${encodeURIComponent(item.name)}`}
              aria-label={`Explore ${item.name} collection`}
              className="group relative flex min-h-[350px] cursor-pointer flex-col justify-between overflow-hidden border border-[#c3a16b]/30 bg-[#eae3d5] p-7 transition duration-500 hover:bg-[#211f19] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a17c45]"
            >

              <div className="flex items-center justify-between">
                <span className="text-xs tracking-widest text-[#a17c45]">
                  {item.number}
                </span>

                <ArrowUpRight
                  size={18}
                  className="text-[#a17c45] transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#d5b77e]"
                />
              </div>

              <div className="text-center transition duration-500 group-hover:scale-110">
                <p
                  dir="rtl"
                  className="font-editorial text-6xl text-[#a17c45] transition-colors group-hover:text-[#d5b77e]"
                >
                  {item.symbol}
                </p>
              </div>

              <div>
                <h3 className="font-editorial text-3xl text-[#211f19] transition-colors group-hover:text-[#e9d8b7]">
                  {item.name}
                </h3>

                <p className="mt-2 text-xs tracking-wider text-[#777064] transition-colors group-hover:text-white/50">
                  {item.subtitle}
                </p>

                <p className="mt-5 translate-y-2 text-[10px] uppercase tracking-[0.2em] text-[#d5b77e] opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  Explore Collection →
                </p>
              </div>

            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}
