
import Link from "next/link";
import Navbar from "../../../components/layout/Navbar";
import Footer from "../../../components/layout/Footer";
import {
  FileText,
  ShoppingBag,
  CreditCard,
  Truck,
  RefreshCcw,
  ShieldCheck,
  Scale,
  Mail,
  ArrowRight,
} from "lucide-react";

const sections = [
  {
    number: "01",
    title: "Acceptance of Terms",
    content: [
      "By accessing or using the NOORÉ website, you agree to comply with these Terms & Conditions. If you do not agree with any part of these terms, please discontinue using our website.",
      "These terms apply to all visitors, customers, and individuals who interact with our website and services.",
    ],
  },
  {
    number: "02",
    title: "Products & Artwork",
    content: [
      "NOORÉ offers Islamic calligraphy artwork and related products. We make reasonable efforts to display product descriptions, colors, dimensions, and images accurately.",
      "Actual product appearance may vary slightly due to screen settings, lighting, materials, and handcrafted production variations.",
      "Product availability is subject to change without prior notice.",
    ],
  },
  {
    number: "03",
    title: "Orders & Order Acceptance",
    content: [
      "Placing an order through our website constitutes a purchase request. An order is subject to acceptance and confirmation by NOORÉ.",
      "We reserve the right to review, decline, or cancel an order where necessary, including situations involving incorrect information, suspected fraudulent activity, product unavailability, or pricing errors.",
      "Customers are responsible for providing accurate contact and delivery information when placing an order.",
    ],
  },
  {
    number: "04",
    title: "Pricing & Payments",
    content: [
      "Product prices are displayed in the currency indicated on the website. Prices, promotions, and availability may change without prior notice.",
      "Available payment methods may include Cash on Delivery, bank transfer, and online payment, depending on location and availability.",
      "Online payments are processed through third-party payment providers. Additional terms from those providers may apply.",
      "Any applicable delivery charges, taxes, customs duties, or other fees will be communicated where relevant.",
    ],
  },
  {
    number: "05",
    title: "Shipping & Delivery",
    content: [
      "Delivery estimates are provided for guidance and may vary depending on destination, courier availability, order processing, and other circumstances.",
      "Customers must provide a complete and accurate delivery address and contact number.",
      "International orders may be subject to customs duties, import taxes, and other charges imposed by the destination country.",
      "For further information, please review our Shipping & Delivery policy.",
    ],
  },
  {
    number: "06",
    title: "Returns & Exchanges",
    content: [
      "Returns and exchanges are handled according to our Returns & Exchanges policy.",
      "Eligibility may depend on the condition of the product, the reason for the request, the time elapsed since delivery, and whether the artwork was customized.",
      "Customers should contact our support team before sending any item back.",
    ],
  },
  {
    number: "07",
    title: "Intellectual Property",
    content: [
      "All website content, including branding, logos, product photography, artwork, graphics, text, and visual designs, belongs to NOORÉ or its respective licensors unless otherwise stated.",
      "You may not reproduce, distribute, modify, commercially exploit, or use our content without prior written permission.",
    ],
  },
  {
    number: "08",
    title: "Website Usage",
    content: [
      "You agree to use our website for lawful purposes and not to interfere with its operation, security, or availability.",
      "You must not attempt unauthorized access, introduce malicious code, misuse website functionality, or submit false or misleading information.",
    ],
  },
  {
    number: "09",
    title: "Third-Party Services",
    content: [
      "Our website may rely on third-party services such as payment processors, hosting providers, and delivery companies.",
      "These services may operate under their own terms and conditions. NOORÉ is not responsible for the independent policies or practices of third-party providers.",
    ],
  },
  {
    number: "10",
    title: "Limitation of Liability",
    content: [
      "To the extent permitted by applicable law, NOORÉ will not be responsible for indirect or consequential losses arising from the use of our website or services.",
      "Nothing in these terms is intended to exclude or limit any rights or liabilities that cannot legally be excluded or limited under applicable law.",
    ],
  },
  {
    number: "11",
    title: "Changes to These Terms",
    content: [
      "We may update these Terms & Conditions when our services, business practices, or applicable legal requirements change.",
      "Updated terms will be published on this page with a revised effective date. Continued use of the website after changes take effect may constitute acceptance of the updated terms, where permitted by law.",
    ],
  },
  {
    number: "12",
    title: "Governing Law",
    content: [
      "These terms are intended to be interpreted in accordance with applicable laws and regulations. Any applicable jurisdiction or dispute-resolution arrangements should be confirmed by NOORÉ before publication.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#f5f1e8]">

      {/* HERO */}
      <div className="bg-[#171713]">
        <Navbar />

        <section className="px-6 pb-20 pt-36 text-center text-white">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#c3a16b]">
            Clear Expectations. Trusted Experiences.
          </p>

          <h1 className="font-editorial text-6xl md:text-8xl">
            Terms & Conditions
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/50">
            Please review the terms that govern your use of the NOORÉ
            website, products, and services.
          </p>
        </section>
      </div>

      {/* INTRO */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="border border-[#d9d0bf] bg-[#eee8dc] p-8 md:p-12">

          <div className="flex h-14 w-14 items-center justify-center border border-[#d9d0bf]">
            <Scale
              size={27}
              strokeWidth={1.3}
              className="text-[#a17c45]"
            />
          </div>

          <p className="mt-7 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            Important Information
          </p>

          <h2 className="mt-4 font-editorial text-4xl leading-tight text-[#171713]">
            A Transparent Relationship.
            <br />
            Built On Trust.
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#777064]">
            These Terms & Conditions explain the rules, responsibilities,
            and expectations that apply when you browse our website or
            purchase artwork from NOORÉ. We encourage you to read them
            carefully before placing an order.
          </p>

          <p className="mt-5 text-xs text-[#777064]">
            Effective Date: December 26, 2026
          </p>
        </div>
      </section>

      {/* QUICK HIGHLIGHTS */}
      <section className="bg-[#171713] px-6 py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              icon: ShoppingBag,
              title: "Orders",
              description: "Order placement and acceptance guidelines.",
            },
            {
              icon: CreditCard,
              title: "Payments",
              description: "Pricing and payment-related information.",
            },
            {
              icon: Truck,
              title: "Delivery",
              description: "Shipping and delivery expectations.",
            },
            {
              icon: RefreshCcw,
              title: "Returns",
              description: "Our return and exchange guidelines.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="text-center">
                <Icon
                  size={27}
                  strokeWidth={1.3}
                  className="mx-auto text-[#c3a16b]"
                />

                <h3 className="mt-5 font-editorial text-2xl">
                  {item.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-xs leading-6 text-white/50">
                  {item.description}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      {/* TERMS CONTENT */}
      <section className="mx-auto max-w-4xl px-6 py-20">

        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            Terms Of Service
          </p>

          <h2 className="mt-4 font-editorial text-4xl text-[#171713]">
            Understanding Our Terms
          </h2>
        </div>

        <div className="space-y-12">

          {sections.map((section) => (
            <article
              key={section.number}
              className="border-b border-[#d9d0bf] pb-10"
            >
              <div className="flex items-start gap-5">

                <span className="pt-1 text-xs tracking-widest text-[#a17c45]">
                  {section.number}
                </span>

                <div className="flex-1">
                  <h3 className="font-editorial text-3xl text-[#171713]">
                    {section.title}
                  </h3>

                  <div className="mt-5 space-y-4">
                    {section.content.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-sm leading-8 text-[#777064]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                </div>
              </div>
            </article>
          ))}

        </div>
      </section>

      {/* RELATED POLICIES */}
      <section className="bg-[#eee8dc] px-6 py-16">
        <div className="mx-auto max-w-5xl">

          <div className="mb-10 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[#a17c45]">
              Helpful Information
            </p>

            <h2 className="mt-4 font-editorial text-4xl">
              Explore Our Policies
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">

            <Link
              href="/shipping"
              className="group border border-[#d9d0bf] bg-[#f5f1e8] p-6 transition hover:border-[#a17c45]"
            >
              <Truck size={23} className="text-[#a17c45]" />

              <h3 className="mt-5 font-editorial text-2xl">
                Shipping Policy
              </h3>

              <p className="mt-3 text-xs leading-6 text-[#777064]">
                Learn about delivery times and shipping information.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#a17c45]">
                Explore <ArrowRight size={14} />
              </span>
            </Link>

            <Link
              href="/returns"
              className="group border border-[#d9d0bf] bg-[#f5f1e8] p-6 transition hover:border-[#a17c45]"
            >
              <RefreshCcw size={23} className="text-[#a17c45]" />

              <h3 className="mt-5 font-editorial text-2xl">
                Returns Policy
              </h3>

              <p className="mt-3 text-xs leading-6 text-[#777064]">
                Understand returns, exchanges, and refunds.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#a17c45]">
                Explore <ArrowRight size={14} />
              </span>
            </Link>

            <Link
              href="/privacy"
              className="group border border-[#d9d0bf] bg-[#f5f1e8] p-6 transition hover:border-[#a17c45]"
            >
              <ShieldCheck size={23} className="text-[#a17c45]" />

              <h3 className="mt-5 font-editorial text-2xl">
                Privacy Policy
              </h3>

              <p className="mt-3 text-xs leading-6 text-[#777064]">
                Learn how we handle and protect your information.
              </p>

              <span className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#a17c45]">
                Explore <ArrowRight size={14} />
              </span>
            </Link>

          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-6 py-16 text-center">

        <Mail
          size={30}
          strokeWidth={1.3}
          className="mx-auto text-[#a17c45]"
        />

        <p className="mt-5 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
          Need Clarification?
        </p>

        <h2 className="mt-4 font-editorial text-4xl text-[#171713]">
          We're Here To Help.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#777064]">
          If you have any questions about these terms, please
          contact our team.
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
