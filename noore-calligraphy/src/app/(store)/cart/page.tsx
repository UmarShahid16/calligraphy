
"use client";

import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useCartStore } from "../../../store/cart-store";
import {
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
} from "lucide-react";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore(
    (state) => state.updateQuantity
  );
  const removeItem = useCartStore(
    (state) => state.removeItem
  );

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#f5f1e8]">
      <div className="bg-[#171713]">
        <Navbar />

        <section className="px-6 pb-16 pt-36 text-center text-white">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#c3a16b]">
            Your Selection
          </p>

          <h1 className="font-editorial text-6xl md:text-7xl">
            Shopping Bag
          </h1>

          <p className="mt-4 text-sm text-white/50">
            Your selected pieces of art, all in one place.
          </p>
        </section>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

        {items.length === 0 ? (
          <div className="py-20 text-center">
            <ShoppingBag
              size={42}
              strokeWidth={1}
              className="mx-auto text-[#a17c45]"
            />

            <h2 className="mt-7 font-editorial text-4xl">
              Your bag is empty
            </h2>

            <p className="mt-4 text-sm text-[#777064]">
              Discover artwork that brings meaning to your space.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-flex items-center gap-3 bg-[#171713] px-8 py-4 text-xs uppercase tracking-widest text-white hover:bg-[#a17c45]"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-10 flex items-center justify-between">
              <h2 className="font-editorial text-4xl">
                Your Artwork
              </h2>

              <Link
                href="/shop"
                className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#a17c45]"
              >
                <ArrowLeft size={15} />
                Continue Shopping
              </Link>
            </div>

            <div className="grid gap-12 lg:grid-cols-[1fr_350px]">

              {/* CART ITEMS */}
              <div className="space-y-6">

                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-5 border-b border-[#d9d0bf] pb-6 sm:flex-row"
                  >

                    <div
                      className="flex aspect-square w-full shrink-0 items-center justify-center sm:w-36"
                      style={{ backgroundColor: item.color }}
                    >
                      <div className="flex h-[75%] w-[75%] items-center justify-center border-[6px] border-[#a17c45] bg-[#e9dfca]">
                        <p
                          dir="rtl"
                          className="font-editorial text-3xl text-[#72552f]"
                        >
                          {item.artwork}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-5">

                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-[#a17c45]">
                          {item.category}
                        </p>

                        <h3 className="mt-2 font-editorial text-3xl">
                          {item.name}
                        </h3>

                        <p className="mt-2 text-xs text-[#777064]">
                          {item.description}
                        </p>

                        <p className="mt-3 text-sm">
                          Rs. {item.price.toLocaleString("en-PK")}
                        </p>
                      </div>

                      <div className="flex items-center justify-between">

                        <div className="flex items-center border border-[#d9d0bf]">

                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="p-3 hover:bg-[#e9e1d3]"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="min-w-8 text-center text-sm">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="p-3 hover:bg-[#e9e1d3]"
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>

                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="flex items-center gap-2 text-xs text-red-700 hover:text-red-900"
                        >
                          <Trash2 size={15} />
                          Remove
                        </button>

                      </div>

                    </div>
                  </div>
                ))}

              </div>

              {/* ORDER SUMMARY */}
              <aside className="h-fit border border-[#d9d0bf] bg-[#eee8dc] p-7">

                <h3 className="font-editorial text-3xl">
                  Order Summary
                </h3>

                <div className="my-7 space-y-5 border-y border-[#d9d0bf] py-6">

                  <div className="flex justify-between text-sm">
                    <span className="text-[#777064]">
                      Items ({items.reduce((sum, item) => sum + item.quantity, 0)})
                    </span>

                    <span>
                      Rs. {subtotal.toLocaleString("en-PK")}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-[#777064]">
                      Shipping
                    </span>

                    <span className="text-xs text-[#777064]">
                      Calculated at checkout
                    </span>
                  </div>

                </div>

                <div className="flex items-center justify-between">
                  <span className="font-editorial text-2xl">
                    Subtotal
                  </span>

                  <span className="text-lg font-medium">
                    Rs. {subtotal.toLocaleString("en-PK")}
                  </span>
                </div>

                <p className="mt-4 text-xs leading-6 text-[#777064]">
                  Shipping charges will be calculated based on your delivery location.
                </p>

                <div className="mt-7 border-t border-[#d9d0bf] pt-6">

                  <Link
                    href="/checkout"
                    className="flex w-full cursor-pointer items-center justify-center gap-3 bg-[#171713] px-6 py-4 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#c3a16b] hover:text-[#171713]"
                  >
                    Proceed to Checkout
                    <ArrowLeft size={16} className="rotate-180" />
                  </Link>

                  <p className="mt-4 text-center text-xs leading-6 text-[#777064]">
                    Secure checkout. Your selected artwork is waiting for you.
                  </p>

                </div>

              </aside>

            </div>
          </>
        )}

      </section>

      <Footer />
    </main>
  );
}
