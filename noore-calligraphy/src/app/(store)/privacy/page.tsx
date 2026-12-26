
import Link from "next/link";
import Navbar from "../../../components/layout/Navbar";
import Footer from "../../../components/layout/Footer";
import {
  ShieldCheck,
  LockKeyhole,
  Database,
  Cookie,
  UserCheck,
  Mail,
  ArrowRight,
} from "lucide-react";

const sections = [
  {
    number: "01",
    title: "Information We Collect",
    content: [
      "When you interact with NOORÉ, we may collect information you provide directly, including your name, email address, phone number, billing details, shipping address, and information submitted through our contact forms.",
      "We may also collect certain technical information when you browse our website, such as your IP address, browser type, device information, and pages visited.",
    ],
  },
  {
    number: "02",
    title: "How We Use Your Information",
    content: [
      "We use your information to process and fulfill orders, arrange deliveries, communicate order updates, respond to customer inquiries, and provide customer support.",
      "We may also use information to improve our website, understand customer preferences, prevent fraudulent activity, and maintain the security of our services.",
    ],
  },
  {
    number: "03",
    title: "Payment Information",
    content: [
      "Payments may be processed through third-party payment providers. When you make an online payment, your payment details may be collected and processed directly by the relevant payment provider.",
      "NOORÉ does not intend to store complete debit or credit card numbers or card security codes on its own systems. Payment processing is subject to the payment provider's privacy and security practices.",
    ],
  },
  {
    number: "04",
    title: "Cookies & Website Analytics",
    content: [
      "Our website may use cookies and similar technologies to remember preferences, maintain shopping cart functionality, understand website usage, and improve your browsing experience.",
      "You can manage or disable cookies through your browser settings. Some website features may not function properly if certain cookies are disabled.",
    ],
  },
  {
    number: "05",
    title: "Sharing of Information",
    content: [
      "We may share relevant information with trusted service providers who help us operate our business, including delivery companies, payment processors, hosting providers, and technical service providers.",
      "Information may also be disclosed where required by applicable law, regulation, legal process, or to protect our legitimate rights and the security of our customers.",
      "We do not intend to sell your personal information to third parties.",
    ],
  },
  {
    number: "06",
    title: "Data Security",
    content: [
      "We take reasonable technical and organizational measures to protect personal information against unauthorized access, loss, misuse, alteration, or disclosure.",
      "However, no internet transmission or electronic storage system can be guaranteed to be completely secure.",
    ],
  },
  {
    number: "07",
    title: "Data Retention",
    content: [
      "We retain personal information for as long as reasonably necessary to fulfill orders, provide services, resolve disputes, maintain business records, and comply with applicable legal obligations.",
      "Retention periods may vary depending on the type of information and the purpose for which it was collected.",
    ],
  },
  {
    number: "08",
    title: "Your Privacy Choices",
    content: [
      "Depending on applicable law, you may have rights to request access to, correction of, or deletion of certain personal information.",
      "You may also contact us regarding your communication preferences or questions about how your information is handled.",
    ],
  },
  {
    number: "09",
    title: "Third-Party Services",
    content: [
      "Our website may contain links to third-party websites or services. These services operate under their own privacy policies, and we are not responsible for their privacy practices.",
      "We encourage you to review the privacy policies of third-party services before providing them with personal information.",
    ],
  },
  {
    number: "10",
    title: "Changes to This Policy",
    content: [
      "We may update this Privacy Policy from time to time to reflect changes in our services, business practices, or applicable legal requirements.",
      "Any updated version will be published on this page with a revised effective date.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#f5f1e8]">

      {/* HERO */}
      <div className="bg-[#171713]">
        <Navbar />

        <section className="px-6 pb-20 pt-36 text-center text-white">
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-[#c3a16b]">
            Your Trust Matters To Us
          </p>

          <h1 className="font-editorial text-6xl md:text-8xl">
            Privacy Policy
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/50">
            Your privacy is important. Learn how we collect, use,
            protect, and manage your personal information when you
            interact with NOORÉ.
          </p>
        </section>
      </div>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="border border-[#d9d0bf] bg-[#eee8dc] p-8 md:p-12">

          <div className="flex h-14 w-14 items-center justify-center border border-[#d9d0bf]">
            <ShieldCheck
              size={27}
              strokeWidth={1.3}
              className="text-[#a17c45]"
            />
          </div>

          <p className="mt-7 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            Our Commitment
          </p>

          <h2 className="mt-4 font-editorial text-4xl leading-tight text-[#171713]">
            Your Information.
            <br />
            Our Responsibility.
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#777064]">
            At NOORÉ, we respect the trust you place in us when you
            visit our website, purchase our artwork, or communicate
            with our team. This Privacy Policy explains how personal
            information may be collected, used, stored, and shared
            when you use our website and services.
          </p>

          <p className="mt-5 text-xs text-[#777064]">
            Effective Date: December 26, 2026
          </p>
        </div>
      </section>

      {/* PRIVACY HIGHLIGHTS */}
      <section className="bg-[#171713] px-6 py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              icon: LockKeyhole,
              title: "Data Protection",
              description: "Reasonable measures to protect your information.",
            },
            {
              icon: Database,
              title: "Responsible Use",
              description: "Information used to provide and improve our services.",
            },
            {
              icon: Cookie,
              title: "Cookie Awareness",
              description: "Technologies that help improve your experience.",
            },
            {
              icon: UserCheck,
              title: "Your Choices",
              description: "Contact us regarding your personal information.",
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

      {/* POLICY CONTENT */}
      <section className="mx-auto max-w-4xl px-6 py-20">

        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-[#a17c45]">
            Policy Details
          </p>

          <h2 className="mt-4 font-editorial text-4xl text-[#171713]">
            Understanding Your Privacy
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

      {/* CONTACT */}
      <section className="bg-[#eee8dc] px-6 py-16 text-center">

        <Mail
          size={30}
          strokeWidth={1.3}
          className="mx-auto text-[#a17c45]"
        />

        <p className="mt-5 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
          Privacy Questions
        </p>

        <h2 className="mt-4 font-editorial text-4xl text-[#171713]">
          We're Here To Help.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#777064]">
          If you have questions about this Privacy Policy or how your
          personal information is handled, please get in touch with us.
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
