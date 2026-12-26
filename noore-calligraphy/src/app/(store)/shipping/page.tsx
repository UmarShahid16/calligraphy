
import Link from "next/link";
import Navbar from "../../../components/layout/Navbar";
import Footer from "../../../components/layout/Footer";
import {
  Truck,
  PackageCheck,
  Globe2,
  Clock,
  ShieldCheck,
  MapPin,
  ArrowRight,
  MessageCircle,
  HelpCircle,
} from "lucide-react";

const faqs = [
  {
    question: "How long will my order take to arrive?",
    answer:
      "Orders within Pakistan typically arrive within 3–7 business days after dispatch. International orders may take 7–15 business days, depending on the destination.",
  },
  {
    question: "Do you deliver internationally?",
    answer:
      "Yes. We aim to serve customers worldwide. International delivery availability and charges depend on the destination.",
  },
  {
    question: "How much does shipping cost?",
    answer:
      "Standard shipping within Pakistan is estimated at Rs. 250. International shipping charges are calculated based on destination and parcel weight.",
  },
  {
    question: "Can I track my order?",
    answer:
      "Once your order is dispatched, tracking information can be shared with you through your registered email or phone number.",
  },
  {
    question: "What if my artwork arrives damaged?",
    answer:
      "Please contact our support team with your order number and clear photographs of the damaged packaging and artwork so we can assist you.",
  },
  {
    question: "Can I change my delivery address?",
    answer:
      "Please contact us as soon as possible. Address changes may not be possible once an order has been dispatched.",
  },
];

export default function ShippingPage() {
  return (
    <main className="min-h-screen bg-[#f5f1e8]">

      {/* HERO */}
      <div className="bg-[#171713]">
        <Navbar />

        <section className="px-6 pb-20 pt-36 text-center text-white">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#c3a16b]">
            From Our Hands To Your Home
          </p>

          <h1 className="font-editorial text-6xl md:text-8xl">
            Shipping & Delivery
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/50">
            Every piece of art deserves careful handling. We work to ensure
            your selected artwork reaches you safely and beautifully.
          </p>
        </section>
      </div>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            Our Delivery Promise
          </p>

          <h2 className="mt-5 font-editorial text-4xl leading-tight text-[#171713] md:text-5xl">
            Carefully Packed.
            <br />
            Thoughtfully Delivered.
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#777064]">
            Our framed calligraphy artwork is prepared with care and
            protective packaging to help ensure it reaches your doorstep
            in excellent condition.
          </p>
        </div>
      </section>

      {/* SHIPPING OPTIONS */}
      <section className="bg-[#eee8dc] px-6 py-20">
        <div className="mx-auto max-w-7xl lg:px-6">

          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[#a17c45]">
              Where We Deliver
            </p>

            <h2 className="mt-4 font-editorial text-4xl text-[#171713]">
              Delivery Across Borders
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-2">

            {/* PAKISTAN */}
            <div className="border border-[#d9d0bf] bg-[#f5f1e8] p-8 md:p-10">
              <div className="flex h-14 w-14 items-center justify-center border border-[#d9d0bf]">
                <Truck size={25} className="text-[#a17c45]" />
              </div>

              <h3 className="mt-7 font-editorial text-3xl">
                Within Pakistan
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#777064]">
                We aim to deliver our artwork across major cities and
                locations throughout Pakistan.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#d9d0bf] pt-7">
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-[#777064]">Estimated Delivery</span>
                  <span>3–7 Business Days</span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-[#777064]">Standard Shipping</span>
                  <span>Rs. 250</span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-[#777064]">Payment Options</span>
                  <span>COD / Online</span>
                </div>
              </div>
            </div>

            {/* INTERNATIONAL */}
            <div className="border border-[#d9d0bf] bg-[#f5f1e8] p-8 md:p-10">
              <div className="flex h-14 w-14 items-center justify-center border border-[#d9d0bf]">
                <Globe2 size={25} className="text-[#a17c45]" />
              </div>

              <h3 className="mt-7 font-editorial text-3xl">
                International Delivery
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#777064]">
                Bringing meaningful art to homes around the world.
                International shipping availability depends on destination.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#d9d0bf] pt-7">
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-[#777064]">Estimated Delivery</span>
                  <span>7–15 Business Days</span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-[#777064]">Shipping Charges</span>
                  <span>Calculated Separately</span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-[#777064]">Payment Options</span>
                  <span>Online Payment</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="mb-14 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            The Journey
          </p>

          <h2 className="mt-4 font-editorial text-4xl text-[#171713]">
            From Order To Delivery
          </h2>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              number: "01",
              icon: PackageCheck,
              title: "Order Received",
              description:
                "Your order is received and prepared for processing.",
            },
            {
              number: "02",
              icon: ShieldCheck,
              title: "Careful Packaging",
              description:
                "Your selected artwork is carefully packed for transit.",
            },
            {
              number: "03",
              icon: Truck,
              title: "Dispatched",
              description:
                "Your package is handed over to our delivery partner.",
            },
            {
              number: "04",
              icon: MapPin,
              title: "Delivered",
              description:
                "Your artwork arrives at your selected delivery address.",
            },
          ].map((step) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="text-center">
                <div className="relative mx-auto flex h-16 w-16 items-center justify-center border border-[#d9d0bf]">
                  <Icon size={25} className="text-[#a17c45]" />
                </div>

                <p className="mt-6 text-xs tracking-[0.25em] text-[#a17c45]">
                  STEP {step.number}
                </p>

                <h3 className="mt-3 font-editorial text-2xl">
                  {step.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#777064]">
                  {step.description}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      {/* IMPORTANT INFORMATION */}
      <section className="bg-[#171713] px-6 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center lg:px-6">

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#c3a16b]">
              A Little More Information
            </p>

            <h2 className="mt-5 font-editorial text-4xl leading-tight md:text-5xl">
              Your Artwork
              <br />
              Deserves The Best Care.
            </h2>

            <p className="mt-6 text-sm leading-8 text-white/50">
              We take special care when preparing framed artwork for
              delivery. However, delivery times may vary due to
              circumstances beyond our control.
            </p>
          </div>

          <div className="space-y-7">

            <div className="flex gap-5">
              <Clock size={22} className="mt-1 shrink-0 text-[#c3a16b]" />

              <div>
                <h3 className="text-sm">Processing Time</h3>
                <p className="mt-2 text-sm leading-7 text-white/50">
                  Orders are generally prepared within 1–3 business days.
                  Custom artwork may require additional time.
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <PackageCheck size={22} className="mt-1 shrink-0 text-[#c3a16b]" />

              <div>
                <h3 className="text-sm">Damaged Packages</h3>
                <p className="mt-2 text-sm leading-7 text-white/50">
                  If your artwork arrives damaged, contact us with
                  photographs and your order number.
                </p>
              </div>
            </div>

            <div className="flex gap-5">
              <Globe2 size={22} className="mt-1 shrink-0 text-[#c3a16b]" />

              <div>
                <h3 className="text-sm">Customs & Duties</h3>
                <p className="mt-2 text-sm leading-7 text-white/50">
                  International customers may be responsible for
                  applicable customs duties and import taxes.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            Need More Information?
          </p>

          <h2 className="mt-4 font-editorial text-4xl">
            Shipping FAQs
          </h2>
        </div>

        <div className="divide-y divide-[#d9d0bf] border-y border-[#d9d0bf]">
          {faqs.map((faq, index) => (
            <details key={index} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-medium text-[#171713]">
                {faq.question}

                <span className="text-xl text-[#a17c45] transition group-open:rotate-45">
                  +
                </span>
              </summary>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#777064]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-[#eee8dc] px-6 py-16 text-center">
        <MessageCircle
          size={30}
          strokeWidth={1.2}
          className="mx-auto text-[#a17c45]"
        />

        <h2 className="mt-5 font-editorial text-4xl">
          Still Have Questions?
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#777064]">
          Our team is always happy to help you with your delivery
          and shipping-related questions.
        </p>

        <Link
          href="/contact"
          className="mt-8 inline-flex items-center gap-3 bg-[#171713] px-8 py-4 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#c3a16b] hover:text-[#171713]"
        >
          Contact Our Team
          <ArrowRight size={15} />
        </Link>
      </section>

      <Footer />
    </main>
  );
}
