
"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../../../components/layout/Navbar";
import Footer from "../../../components/layout/Footer";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  Send,
} from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your name";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.subject) {
      newErrors.subject = "Please select a subject";
    }

    if (!form.message.trim()) {
      newErrors.message = "Please enter your message";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    // Temporary demo submission. Connect email/API before launch.
    setSubmitted(true);
    setForm({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="min-h-screen bg-[#f5f1e8]">
      {/* HERO */}
      <div className="bg-[#171713]">
        <Navbar />

        <section className="px-6 pb-20 pt-36 text-center text-white">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#c3a16b]">
            We Would Love To Hear From You
          </p>

          <h1 className="font-editorial text-6xl md:text-8xl">
            Let's Connect
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/50">
            Whether you have a question about our artwork, an existing order,
            or a special request, our team is here to help.
          </p>
        </section>
      </div>

      {/* CONTACT CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">

        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">

          {/* LEFT CONTACT INFORMATION */}
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#a17c45]">
              Get In Touch
            </p>

            <h2 className="mt-5 font-editorial text-5xl leading-tight text-[#171713]">
              We're Here To
              <br />
              Make Things
              <br />
              Meaningful.
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#777064]">
              Your experience matters to us. Reach out with any questions
              and we will be happy to assist you.
            </p>

            <div className="mt-12 space-y-9">

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#d9d0bf]">
                  <Mail size={20} className="text-[#a17c45]" />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-[#777064]">
                    Email Us
                  </p>

                  <a
                    href="mailto:hello@nooreart.com"
                    className="mt-2 block text-sm text-[#171713] hover:text-[#a17c45]"
                  >
                    hello@nooreart.com
                  </a>

                  <p className="mt-1 text-xs text-[#777064]">
                    We usually respond within 24 hours.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#d9d0bf]">
                  <Phone size={20} className="text-[#a17c45]" />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-[#777064]">
                    Call / WhatsApp
                  </p>

                  <a
                    href="tel:+923001234567"
                    className="mt-2 block text-sm text-[#171713] hover:text-[#a17c45]"
                  >
                    +92 300 1234567
                  </a>

                  <p className="mt-1 text-xs text-[#777064]">
                    Monday – Saturday, 10 AM – 6 PM.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#d9d0bf]">
                  <MapPin size={20} className="text-[#a17c45]" />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-[#777064]">
                    Our Location
                  </p>

                  <p className="mt-2 text-sm text-[#171713]">
                    DHA Phase 6, Karachi, Pakistan
                  </p>

                  <p className="mt-1 text-xs text-[#777064]">
                    Serving customers worldwide.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#d9d0bf]">
                  <Clock size={20} className="text-[#a17c45]" />
                </div>

                <div>
                  <p className="text-xs uppercase tracking-widest text-[#777064]">
                    Business Hours
                  </p>

                  <p className="mt-2 text-sm text-[#171713]">
                    Monday – Saturday
                  </p>

                  <p className="mt-1 text-xs text-[#777064]">
                    10:00 AM – 6:00 PM (PKT)
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT CONTACT FORM */}
          <div className="border border-[#d9d0bf] bg-[#eee8dc] p-7 sm:p-10">

            {submitted ? (
              <div className="flex min-h-[500px] flex-col items-center justify-center text-center">

                <CheckCircle2
                  size={55}
                  strokeWidth={1.2}
                  className="text-[#a17c45]"
                />

                <p className="mt-7 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
                  Message Received
                </p>

                <h2 className="mt-4 font-editorial text-4xl text-[#171713]">
                  Thank You For Reaching Out
                </h2>

                <p className="mt-5 max-w-sm text-sm leading-7 text-[#777064]">
                  Your message has been submitted in this demo.
                  Our team will be happy to assist you once message
                  delivery is connected.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-9 bg-[#171713] px-8 py-4 text-xs uppercase tracking-widest text-white transition hover:bg-[#c3a16b] hover:text-[#171713]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <p className="text-xs uppercase tracking-[0.3em] text-[#a17c45]">
                  Send Us A Message
                </p>

                <h2 className="mt-4 font-editorial text-4xl text-[#171713]">
                  How Can We Help?
                </h2>

                <p className="mt-3 text-sm text-[#777064]">
                  Fill out the form below and let us know how we can assist.
                </p>

                <form onSubmit={handleSubmit} className="mt-9 space-y-6">

                  <div className="grid gap-6 sm:grid-cols-2">

                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-widest">
                        Your Name *
                      </label>

                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full border border-[#d9d0bf] bg-transparent px-4 py-4 text-sm outline-none focus:border-[#a17c45]"
                      />

                      {errors.name && (
                        <p className="mt-2 text-xs text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-widest">
                        Email Address *
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full border border-[#d9d0bf] bg-transparent px-4 py-4 text-sm outline-none focus:border-[#a17c45]"
                      />

                      {errors.email && (
                        <p className="mt-2 text-xs text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">

                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-widest">
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+92 300 1234567"
                        className="w-full border border-[#d9d0bf] bg-transparent px-4 py-4 text-sm outline-none focus:border-[#a17c45]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-widest">
                        Subject *
                      </label>

                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full border border-[#d9d0bf] bg-[#eee8dc] px-4 py-4 text-sm outline-none focus:border-[#a17c45]"
                      >
                        <option value="">Select Subject</option>
                        <option value="Order Inquiry">Order Inquiry</option>
                        <option value="Product Information">Product Information</option>
                        <option value="Shipping & Delivery">Shipping & Delivery</option>
                        <option value="Custom Artwork">Custom Artwork</option>
                        <option value="Other">Other</option>
                      </select>

                      {errors.subject && (
                        <p className="mt-2 text-xs text-red-700">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                  </div>

                  <div>
                    <label className="mb-2 block text-xs uppercase tracking-widest">
                      Your Message *
                    </label>

                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder="Tell us how we can help you..."
                      className="w-full resize-none border border-[#d9d0bf] bg-transparent px-4 py-4 text-sm outline-none focus:border-[#a17c45]"
                    />

                    {errors.message && (
                      <p className="mt-2 text-xs text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-3 bg-[#171713] px-6 py-5 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#c3a16b] hover:text-[#171713]"
                  >
                    Send Message
                    <Send size={15} />
                  </button>

                  <p className="text-center text-[10px] leading-5 text-[#777064]">
                    Your information will only be used to respond to your inquiry.
                  </p>

                </form>
              </>
            )}

          </div>
        </div>
      </section>

      {/* BOTTOM BRAND SECTION */}
      <section className="bg-[#171713] px-6 py-20 text-center text-white">
        <p className="text-xs uppercase tracking-[0.3em] text-[#c3a16b]">
          Beyond Decoration
        </p>

        <h2 className="mx-auto mt-5 max-w-2xl font-editorial text-4xl leading-tight md:text-5xl">
          Art That Speaks To The Soul.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/50">
          Discover meaningful expressions of faith, crafted to bring
          elegance and inspiration into your everyday spaces.
        </p>

        <Link
          href="/shop"
          className="mt-9 inline-flex items-center gap-3 border border-[#c3a16b] px-8 py-4 text-xs uppercase tracking-widest text-[#c3a16b] transition hover:bg-[#c3a16b] hover:text-[#171713]"
        >
          Explore Our Collection
          <ArrowRight size={15} />
        </Link>
      </section>

      <Footer />
    </main>
  );
}
