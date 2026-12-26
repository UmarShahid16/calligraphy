
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../../../components/layout/Navbar";
import Footer from "../../../components/layout/Footer";
import {
  CheckCircle2,
  PackageCheck,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

interface Order {
  orderId: string;
  createdAt: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  items: {
    id: number;
    name: string;
    price: number;
    quantity: number;
    artwork: string;
    color: string;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: string;
  status: string;
}

export default function ThankYouPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedOrder = sessionStorage.getItem("noore-last-order");

    if (savedOrder) {
      try {
        setOrder(JSON.parse(savedOrder));
      } catch {
        setOrder(null);
      }
    }

    setLoading(false);
  }, []);

  const formatPrice = (amount: number) =>
    `Rs. ${amount.toLocaleString("en-PK")}`;

  const paymentLabel = (method: string) => {
    switch (method) {
      case "cod":
        return "Cash on Delivery";
      case "bank":
        return "Bank Transfer";
      case "online":
        return "Online Payment";
      default:
        return method;
    }
  };

  return (
    <main className="min-h-screen bg-[#f5f1e8]">
      <div className="bg-[#171713]">
        <Navbar />

        <section className="px-6 pb-16 pt-36 text-center text-white">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#c3a16b]">
            NOORÉ — Your Journey Begins
          </p>

          <h1 className="font-editorial text-6xl md:text-7xl">
            Thank You
          </h1>

          <p className="mt-4 text-sm text-white/50">
            Every meaningful space deserves a meaningful expression.
          </p>
        </section>
      </div>

      <section className="mx-auto max-w-4xl px-6 py-16">

        {loading ? (
          <div className="py-20 text-center text-sm text-[#777064]">
            Loading your order...
          </div>
        ) : !order ? (
          <div className="py-16 text-center">
            <ShoppingBag
              size={42}
              strokeWidth={1}
              className="mx-auto text-[#a17c45]"
            />

            <h2 className="mt-6 font-editorial text-4xl">
              No Order Found
            </h2>

            <p className="mt-3 text-sm text-[#777064]">
              We could not find an order confirmation in this session.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-flex items-center gap-3 bg-[#171713] px-8 py-4 text-xs uppercase tracking-widest text-white transition hover:bg-[#c3a16b] hover:text-[#171713]"
            >
              Explore Collection
              <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <>
            {/* SUCCESS MESSAGE */}
            <div className="border border-[#d9d0bf] bg-[#eee8dc] px-6 py-10 text-center sm:px-12">
              <CheckCircle2
                size={48}
                strokeWidth={1.3}
                className="mx-auto text-[#a17c45]"
              />

              <h2 className="mt-5 font-editorial text-4xl text-[#171713]">
                Your Order Is Confirmed
              </h2>

              <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#777064]">
                Thank you, {order.customer.fullName}.
                Your order has been received. We appreciate your
                trust in NOORÉ and look forward to serving you.
              </p>

              <div className="mt-7">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#777064]">
                  Order Number
                </p>

                <p className="mt-2 text-xl tracking-widest text-[#a17c45]">
                  {order.orderId}
                </p>
              </div>
            </div>

            {/* ORDER DETAILS */}
            <div className="mt-10 grid gap-8 md:grid-cols-2">

              <div className="border border-[#d9d0bf] p-6">
                <div className="mb-6 flex items-center gap-3">
                  <PackageCheck
                    size={21}
                    className="text-[#a17c45]"
                  />

                  <h3 className="font-editorial text-2xl">
                    Order Details
                  </h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#777064]">Order Number</span>
                    <span className="text-right">{order.orderId}</span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-[#777064]">Order Date</span>
                    <span className="text-right">
                      {new Date(order.createdAt).toLocaleDateString("en-PK")}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-[#777064]">Payment Method</span>
                    <span className="text-right">
                      {paymentLabel(order.paymentMethod)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4">
                    <span className="text-[#777064]">Status</span>
                    <span className="text-right text-[#a17c45]">
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* DELIVERY DETAILS */}
              <div className="border border-[#d9d0bf] p-6">
                <h3 className="mb-6 font-editorial text-2xl">
                  Delivery Details
                </h3>

                <div className="space-y-3 text-sm leading-6">
                  <p className="font-medium">
                    {order.customer.fullName}
                  </p>

                  <p className="text-[#777064]">
                    {order.customer.address}
                  </p>

                  <p className="text-[#777064]">
                    {order.customer.city}
                    {order.customer.postalCode
                      ? ` - ${order.customer.postalCode}`
                      : ""}
                  </p>

                  <p className="text-[#777064]">
                    +92 {order.customer.phone}
                  </p>

                  <p className="text-[#777064]">
                    {order.customer.email}
                  </p>
                </div>
              </div>

            </div>

            {/* PURCHASED ITEMS */}
            <div className="mt-10 border border-[#d9d0bf] p-6 sm:p-8">
              <h3 className="mb-7 font-editorial text-3xl">
                Your Selected Artwork
              </h3>

              <div className="space-y-6">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 border-b border-[#d9d0bf] pb-6 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="flex h-16 w-16 shrink-0 items-center justify-center"
                        style={{ backgroundColor: item.color }}
                      >
                        <span className="font-editorial text-xl text-[#c3a16b]">
                          {item.artwork}
                        </span>
                      </div>

                      <div>
                        <p className="text-sm font-medium">
                          {item.name}
                        </p>

                        <p className="mt-1 text-xs text-[#777064]">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                    </div>

                    <p className="whitespace-nowrap text-sm">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              {/* TOTAL */}
              <div className="mt-8 space-y-4 border-t border-[#d9d0bf] pt-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#777064]">Subtotal</span>
                  <span>{formatPrice(order.subtotal)}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#777064]">Shipping</span>
                  <span>{formatPrice(order.shipping)}</span>
                </div>

                <div className="flex justify-between border-t border-[#d9d0bf] pt-5">
                  <span className="font-editorial text-2xl">Total</span>
                  <span className="text-lg font-medium">
                    {formatPrice(order.total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 bg-[#171713] px-9 py-4 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#c3a16b] hover:text-[#171713]"
              >
                Continue Shopping
                <ArrowRight size={16} />
              </Link>

              <p className="mt-5 text-xs text-[#777064]">
                Thank you for choosing NOORÉ.
              </p>
            </div>
          </>
        )}

      </section>

      <Footer />
    </main>
  );
}
