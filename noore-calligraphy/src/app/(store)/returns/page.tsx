
import Link from "next/link";
import Navbar from "../../../components/layout/Navbar";
import Footer from "../../../components/layout/Footer";
import {
  RefreshCcw,
  PackageCheck,
  ShieldCheck,
  Clock,
  ClipboardCheck,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const faqs = [
  {
    question: "How many days do I have to request a return?",
    answer:
      "You can request a return or exchange within 7 days of receiving your order, subject to our eligibility conditions.",
  },
  {
    question: "Can I return customized artwork?",
    answer:
      "Customized and personalized artwork is generally not eligible for return unless it arrives damaged or has a manufacturing defect.",
  },
  {
    question: "What if my artwork arrives damaged?",
    answer:
      "Contact our support team within 48 hours of delivery with your order number and clear photographs of the packaging and damaged artwork.",
  },
  {
    question: "Who pays for return shipping?",
    answer:
      "For eligible damaged or incorrect items, return shipping arrangements will be coordinated by our support team. For other approved returns, shipping charges may apply.",
  },
  {
    question: "How long does an exchange take?",
    answer:
      "Once the returned item is received and inspected, an approved exchange will be processed subject to product availability.",
  },
  {
    question: "How will I receive my refund?",
    answer:
      "Approved refunds will be processed through the original payment method or another agreed method. Processing time depends on the payment provider.",
  },
];

export default function ReturnsPage() {
  return (
    <main className="min-h-screen bg-[#f5f1e8]">

      {/* HERO */}
      <div className="bg-[#171713]">
        <Navbar />

        <section className="px-6 pb-20 pt-36 text-center text-white">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#c3a16b]">
            Your Satisfaction Matters
          </p>

          <h1 className="font-editorial text-6xl md:text-8xl">
            Returns & Exchanges
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/50">
            We want every piece of NOORÉ artwork to feel just right.
            Here is everything you need to know about returns and exchanges.
          </p>
        </section>
      </div>

      {/* INTRO */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            Our Promise
          </p>

          <h2 className="mt-5 font-editorial text-4xl leading-tight text-[#171713] md:text-5xl">
            Art Should Bring Joy.
            <br />
            Every Detail Matters.
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#777064]">
            We carefully prepare every order. If something is not right
            with your purchase, our team will work with you to find
            an appropriate solution under this policy.
          </p>
        </div>
      </section>

      {/* RETURN WINDOW */}
      <section className="bg-[#eee8dc] px-6 py-16">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">

          <div className="text-center">
            <Clock
              size={30}
              strokeWidth={1.3}
              className="mx-auto text-[#a17c45]"
            />

            <p className="mt-5 font-editorial text-4xl text-[#171713]">
              7 Days
            </p>

            <p className="mt-3 text-xs uppercase tracking-widest text-[#777064]">
              Return Request Window
            </p>
          </div>

          <div className="text-center">
            <PackageCheck
              size={30}
              strokeWidth={1.3}
              className="mx-auto text-[#a17c45]"
            />

            <p className="mt-5 font-editorial text-4xl text-[#171713]">
              48 Hours
            </p>

            <p className="mt-3 text-xs uppercase tracking-widest text-[#777064]">
              Damage Reporting Window
            </p>
          </div>

          <div className="text-center">
            <RefreshCcw
              size={30}
              strokeWidth={1.3}
              className="mx-auto text-[#a17c45]"
            />

            <p className="mt-5 font-editorial text-4xl text-[#171713]">
              Subject to Review
            </p>

            <p className="mt-3 text-xs uppercase tracking-widest text-[#777064]">
              Exchange Approval
            </p>
          </div>

        </div>
      </section>

      {/* ELIGIBILITY */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            Return Eligibility
          </p>

          <h2 className="mt-4 font-editorial text-4xl text-[#171713]">
            What Can Be Returned?
          </h2>
        </div>

        <div className="grid gap-7 md:grid-cols-2">

          {/* ELIGIBLE */}
          <div className="border border-[#d9d0bf] p-8 md:p-10">
            <div className="flex items-center gap-3">
              <CheckCircle2
                size={23}
                className="text-[#a17c45]"
              />

              <h3 className="font-editorial text-3xl">
                Eligible For Review
              </h3>
            </div>

            <ul className="mt-8 space-y-5 text-sm leading-7 text-[#777064]">
              <li className="flex gap-3">
                <CheckCircle2 size={17} className="mt-1 shrink-0 text-[#a17c45]" />
                Artwork received in damaged condition.
              </li>

              <li className="flex gap-3">
                <CheckCircle2 size={17} className="mt-1 shrink-0 text-[#a17c45]" />
                Incorrect product received compared to the order.
              </li>

              <li className="flex gap-3">
                <CheckCircle2 size={17} className="mt-1 shrink-0 text-[#a17c45]" />
                Manufacturing defects or significant quality issues.
              </li>

              <li className="flex gap-3">
                <CheckCircle2 size={17} className="mt-1 shrink-0 text-[#a17c45]" />
                Unused and eligible items in their original packaging.
              </li>
            </ul>
          </div>

          {/* NOT ELIGIBLE */}
          <div className="border border-[#d9d0bf] p-8 md:p-10">
            <div className="flex items-center gap-3">
              <XCircle
                size={23}
                className="text-[#a17c45]"
              />

              <h3 className="font-editorial text-3xl">
                Generally Not Eligible
              </h3>
            </div>

            <ul className="mt-8 space-y-5 text-sm leading-7 text-[#777064]">
              <li className="flex gap-3">
                <XCircle size={17} className="mt-1 shrink-0 text-[#a17c45]" />
                Customized or personalized artwork, unless defective.
              </li>

              <li className="flex gap-3">
                <XCircle size={17} className="mt-1 shrink-0 text-[#a17c45]" />
                Products damaged after delivery due to misuse.
              </li>

              <li className="flex gap-3">
                <XCircle size={17} className="mt-1 shrink-0 text-[#a17c45]" />
                Items returned without their original packaging.
              </li>

              <li className="flex gap-3">
                <XCircle size={17} className="mt-1 shrink-0 text-[#a17c45]" />
                Requests submitted outside the applicable return window.
              </li>
            </ul>
          </div>

        </div>

        <p className="mt-6 text-xs leading-6 text-[#777064]">
          All requests are subject to inspection and final approval
          under the applicable return policy.
        </p>
      </section>

      {/* PROCESS */}
      <section className="bg-[#171713] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl lg:px-6">

          <div className="mb-14 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[#c3a16b]">
              Simple & Clear
            </p>

            <h2 className="mt-4 font-editorial text-4xl">
              How The Process Works
            </h2>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                number: "01",
                icon: MessageCircle,
                title: "Contact Us",
                description:
                  "Contact our team with your order number and reason for return.",
              },
              {
                number: "02",
                icon: ClipboardCheck,
                title: "Request Review",
                description:
                  "Our team reviews your request and supporting information.",
              },
              {
                number: "03",
                icon: PackageCheck,
                title: "Return Inspection",
                description:
                  "The returned artwork is inspected for eligibility.",
              },
              {
                number: "04",
                icon: RefreshCcw,
                title: "Resolution",
                description:
                  "An approved refund or exchange is arranged.",
              },
            ].map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center border border-white/20">
                    <Icon size={25} className="text-[#c3a16b]" />
                  </div>

                  <p className="mt-6 text-xs tracking-[0.25em] text-[#c3a16b]">
                    STEP {step.number}
                  </p>

                  <h3 className="mt-3 font-editorial text-2xl">
                    {step.title}
                  </h3>

                  <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-white/50">
                    {step.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* REFUND POLICY */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="border border-[#d9d0bf] p-8 md:p-12">
          <ShieldCheck
            size={32}
            strokeWidth={1.3}
            className="text-[#a17c45]"
          />

          <h2 className="mt-6 font-editorial text-4xl">
            Refunds & Exchanges
          </h2>

          <div className="mt-6 space-y-5 text-sm leading-8 text-[#777064]">
            <p>
              Once an eligible return is received and inspected,
              our team will notify you about the approval or rejection
              of your request.
            </p>

            <p>
              Approved refunds will be processed through the original
              payment method or another agreed method. Actual processing
              times may vary depending on your bank or payment provider.
            </p>

            <p>
              Exchanges are subject to product availability. If the
              requested replacement is unavailable, our team will
              discuss an alternative resolution with you.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-6 pb-20">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            Need Clarification?
          </p>

          <h2 className="mt-4 font-editorial text-4xl">
            Returns FAQs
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

      {/* CTA */}
      <section className="bg-[#eee8dc] px-6 py-16 text-center">
        <h2 className="font-editorial text-4xl">
          Need Help With Your Order?
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#777064]">
          Our team is here to help with your return, exchange,
          or any other concern.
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
