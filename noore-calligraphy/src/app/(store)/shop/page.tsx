
"use client";

import { useMemo, useState, useEffect } from "react";
import { useCartStore } from "../../../store/cart-store";
import Link from "next/link";
import {
    Search,
    SlidersHorizontal,
    ShoppingBag,
    ArrowUpRight,
    Check,
    X,
    ArrowRight,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const products = [
    {
        id: 1,
        name: "The Divine Names",
        category: "Asma ul Husna",
        price: 18500,
        artwork: "الله",
        description: "A timeless expression of divine beauty",
        color: "#29251d",
    },
    {
        id: 2,
        name: "Ayatul Kursi",
        category: "Quranic Verses",
        price: 24500,
        artwork: "آية الكرسي",
        description: "A beautiful Quranic composition",
        color: "#353025",
    },
    {
        id: 3,
        name: "Bismillah",
        category: "Bismillah",
        price: 16500,
        artwork: "بسم الله",
        description: "The beauty of a sacred beginning",
        color: "#29261f",
    },
    {
        id: 4,
        name: "Subhan Allah",
        category: "Asma ul Husna",
        price: 19500,
        artwork: "سبحان الله",
        description: "An elegant expression of remembrance",
        color: "#403326",
    },
    {
        id: 5,
        name: "Alhamdulillah",
        category: "Quranic Verses",
        price: 21000,
        artwork: "الحمد لله",
        description: "Art inspired by gratitude",
        color: "#302c24",
    },
    {
        id: 6,
        name: "Sacred Expressions",
        category: "Modern Islamic Art",
        price: 22500,
        artwork: "نور",
        description: "Traditional art with a modern spirit",
        color: "#383025",
    },
];

const categories = [
    "All Artwork",
    "Asma ul Husna",
    "Quranic Verses",
    "Bismillah",
    "Modern Islamic Art",
];

export default function ShopPage() {

    const addItem = useCartStore((state) => state.addItem);

    const cartItems = useCartStore((state) => state.items);
    console.log("Cart items rendered:", cartItems);

    const cartCount = useCartStore((state) =>
        state.items.reduce((total, item) => total + item.quantity, 0)
    );

    type AddedProduct = {
        name: string;
        color: string;
        artwork: string;
    };

    const [addedProduct, setAddedProduct] = useState<AddedProduct | null>(null);

    const [activeCategory, setActiveCategory] = useState("All Artwork");
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("featured");
    // const [cartCount, setCartCount] = useState(0);


    useEffect(() => {
        const params = new URLSearchParams(window.location.search);

        const category = params.get("category");
        const searchQuery = params.get("search");

        if (category) {
            setActiveCategory(category);
        }

        if (searchQuery) {
            setSearch(searchQuery);
        }
    }, []);


    const handleAddToCart = (product: (typeof products)[number]) => {
        addItem({
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            artwork: product.artwork,
            description: product.description,
            color: product.color,
        });

        setAddedProduct({
            name: product.name,
            color: product.color,
            artwork: product.artwork,
        });
    };

    const filteredProducts = useMemo(() => {
        let result = products.filter((product) => {
            const matchesCategory =
                activeCategory === "All Artwork" ||
                product.category === activeCategory;

            const matchesSearch =
                product.name.toLowerCase().includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
        });

        if (sort === "low") {
            result = [...result].sort((a, b) => a.price - b.price);
        }

        if (sort === "high") {
            result = [...result].sort((a, b) => b.price - a.price);
        }

        if (sort === "newest") {
            result = [...result].reverse();
        }

        return result;
    }, [activeCategory, search, sort]);

    return (
        <main className="min-h-screen bg-[#f5f1e8]">

            <Navbar />

            {/* HERO SECTION */}
            <section className="relative flex min-h-[430px] items-center justify-center overflow-hidden bg-[#171713] px-6 text-center text-white">

                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(195,161,107,0.16),transparent_65%)]" />

                <div className="absolute -right-32 top-10 h-96 w-96 rounded-full border border-[#c3a16b]/20" />

                <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full border border-[#c3a16b]/20" />

                <div className="relative z-10 pt-20">

                    <p className="mb-6 text-xs uppercase tracking-[0.4em] text-[#c3a16b]">
                        The NOORÉ Collection
                    </p>

                    <h1 className="font-editorial text-6xl md:text-8xl">
                        Art That <span className="italic text-[#c3a16b]">Speaks.</span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/60">
                        Explore our curated collection of handcrafted
                        Islamic calligraphy, where faith meets timeless artistry.
                    </p>

                    <div className="mx-auto mt-8 h-px w-20 bg-[#c3a16b]" />

                </div>
            </section>

            {/* BREADCRUMB */}
            <div className="border-b border-[#d9d0bf] px-6 py-5 lg:px-16">
                <div className="mx-auto max-w-7xl text-xs tracking-wider text-[#777064]">
                    <Link href="/" className="hover:text-[#a17c45]">
                        HOME
                    </Link>
                    <span className="mx-3">/</span>
                    <span className="text-[#a17c45]">SHOP</span>
                </div>
            </div>

            {/* SHOP CONTENT */}
            <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

                {/* HEADER */}
                <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

                    <div>
                        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
                            Carefully Curated
                        </p>

                        <h2 className="font-editorial text-5xl md:text-6xl">
                            Our Artwork
                        </h2>

                        <p className="mt-4 text-sm text-[#777064]">
                            Discover pieces that bring meaning to your space.
                        </p>
                    </div>

                    <div className="relative">
                        <Search
                            size={17}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b806e]"
                        />

                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search artwork..."
                            className="w-full border border-[#d9d0bf] bg-transparent py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#a17c45] md:w-64"
                        />
                    </div>

                </div>

                {/* FILTERS */}
                <div className="mb-10 flex flex-col justify-between gap-5 border-y border-[#d9d0bf] py-5 lg:flex-row lg:items-center">

                    <div className="flex flex-wrap gap-3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-4 py-3 text-[10px] uppercase tracking-[0.12em] transition ${activeCategory === category
                                    ? "bg-[#171713] text-[#d2b47a]"
                                    : "text-[#777064] hover:bg-[#e9e1d3]"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-3 text-xs text-[#777064]">
                        <SlidersHorizontal size={15} />

                        <span>Sort by:</span>

                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="bg-transparent py-2 text-[#171713] outline-none"
                        >
                            <option value="featured">Featured</option>
                            <option value="newest">Newest</option>
                            <option value="low">Price: Low to High</option>
                            <option value="high">Price: High to Low</option>
                        </select>
                    </div>

                </div>

                {/* PRODUCT COUNT */}
                <div className="flex items-center gap-2 text-xs text-[#777064]">
                    <ShoppingBag size={15} />
                    <span>{cartCount} items added</span>
                </div>

                {/* PRODUCT GRID */}
                <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">

                    {filteredProducts.map((product) => (
                        <article key={product.id} className="group">

                            {/* ARTWORK PREVIEW */}
                            <div
                                className="relative flex aspect-[4/5] items-center justify-center overflow-hidden"
                                style={{ backgroundColor: product.color }}
                            >

                                <div className="absolute inset-5 border border-[#c3a16b]/30" />

                                <div className="relative flex h-[72%] w-[65%] items-center justify-center border-[9px] border-[#a17c45] bg-[#e9dfca] p-3 shadow-2xl transition duration-700 group-hover:scale-105">

                                    <div className="flex h-full w-full items-center justify-center border border-[#a17c45]/40">

                                        <p
                                            dir="rtl"
                                            className="font-editorial text-4xl text-[#72552f] md:text-5xl"
                                        >
                                            {product.artwork}
                                        </p>

                                    </div>
                                </div>

                                <span className="absolute bottom-8 left-8 text-[9px] tracking-[0.3em] text-white/50">
                                    NOORÉ EXCLUSIVE
                                </span>

                                <button
                                    onClick={() => handleAddToCart(product)}
                                    className="cursor-pointer absolute bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-[#c3a16b] text-[#171713] transition hover:bg-white"
                                    aria-label={`Add ${product.name} to cart`}
                                >
                                    <ShoppingBag size={17} />
                                </button>

                            </div>

                            {/* PRODUCT DETAILS */}
                            <div className="pt-5">

                                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-[#a17c45]">
                                    {product.category}
                                </p>

                                <div className="flex items-start justify-between gap-3">

                                    <div>
                                        <h3 className="font-editorial text-3xl">
                                            {product.name}
                                        </h3>

                                        <p className="mt-2 text-xs text-[#777064]">
                                            {product.description}
                                        </p>
                                    </div>

                                    <span className="whitespace-nowrap text-sm">
                                        Rs. {product.price.toLocaleString("en-PK")}
                                    </span>

                                </div>

                                <button
                                    onClick={() => handleAddToCart(product)}
                                    className="mt-5 flex w-full items-center justify-between border border-[#c3a16b]/50 px-5 py-3 text-[10px] uppercase tracking-[0.2em] transition hover:bg-[#171713] hover:text-white cursor-pointer"
                                >
                                    Add to Bag
                                    <ArrowUpRight
                                        size={16}
                                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </button>

                            </div>

                        </article>
                    ))}

                </div>

                {filteredProducts.length === 0 && (
                    <div className="py-24 text-center">
                        <h3 className="font-editorial text-4xl">
                            No Artwork Found
                        </h3>
                        <p className="mt-3 text-sm text-[#777064]">
                            Try another category or search term.
                        </p>
                    </div>
                )}

            </section>

            <Footer />

            {/* ADD TO CART SUCCESS POPUP */}

            {addedProduct && (
                <div className="fixed right-5 top-24 z-[100] w-[calc(100%-40px)] max-w-[390px] animate-[slideIn_0.4s_ease-out] sm:right-8">

                    <div className="relative overflow-hidden border border-[#c3a16b]/50 bg-[#211f19] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">

                        {/* TOP ACCENT */}
                        <div className="absolute left-0 top-0 h-[2px] w-full bg-[#c3a16b]" />

                        {/* HEADER */}
                        <div className="flex items-center justify-between border-b border-white/10 pb-5">

                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c3a16b]/50">
                                    <Check size={17} className="text-[#d5b77e]" />
                                </div>

                                <div>
                                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#d5b77e]">
                                        Successfully Added
                                    </p>

                                    <p className="mt-1 font-editorial text-xl text-white">
                                        Added to Your Bag
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setAddedProduct(null)}
                                aria-label="Close notification"
                                className="text-white/50 transition hover:text-white"
                            >
                                <X size={19} />
                            </button>

                        </div>

                        {/* PRODUCT INFO */}
                        <div className="flex items-center gap-4 py-5">

                            <div
                                className="flex h-[76px] w-[76px] shrink-0 items-center justify-center border border-[#c3a16b]/40"
                                style={{ backgroundColor: addedProduct.color }}
                            >
                                <span className="font-editorial text-3xl text-[#a17c45]">
                                    {addedProduct.artwork}
                                </span>
                            </div>

                            <div className="min-w-0">
                                <p className="text-[9px] uppercase tracking-[0.2em] text-[#c3a16b]">
                                    NOORÉ EXCLUSIVE
                                </p>

                                <h3 className="mt-2 font-editorial text-2xl text-white">
                                    {addedProduct.name}
                                </h3>

                                <p className="mt-1 text-xs text-white/50">
                                    Your selection is waiting for you.
                                </p>
                            </div>

                        </div>

                        {/* ACTIONS */}
                        <Link
                            href="/cart"
                            onClick={() => setAddedProduct(null)}
                            className="flex w-full items-center justify-center gap-3 bg-[#c3a16b] px-5 py-4 text-[10px] uppercase tracking-[0.2em] text-[#171713] transition hover:bg-[#e0c18b]"
                        >
                            <ShoppingBag size={15} />
                            View My Bag
                            <ArrowRight size={15} />
                        </Link>

                        <button
                            type="button"
                            onClick={() => setAddedProduct(null)}
                            className="mt-4 w-full text-center text-[10px] uppercase tracking-[0.2em] text-white/50 transition hover:text-[#d5b77e]"
                        >
                            Continue Shopping
                        </button>

                    </div>
                </div>
            )}

        </main>
    );
}
