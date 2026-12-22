import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customer Support | AW Delivery",
  description:
    "Get help with AW Delivery orders, rider requests, payments, delivery tracking and your account. Contact our support team by email or phone.",
  alternates: {
    canonical: "https://awdelivery.cloud/support",
  },
};

const topics = [
  {
    title: "Orders and delivery requests",
    description:
      "Get help placing a request, checking an order status, or resolving a pickup or delivery issue.",
  },
  {
    title: "Payments and payment confirmation",
    description:
      "Contact us if a payment is pending, a payment confirmation is missing, or you have a question about a transaction.",
  },
  {
    title: "Rider assignment and tracking",
    description:
      "Ask for help with rider assignment, delivery progress, or contacting your assigned rider.",
  },
  {
    title: "Restaurants and shops",
    description:
      "Get assistance with a participating restaurant or shop, availability, or a problem with a request.",
  },
  {
    title: "Account access",
    description:
      "Contact support if you are having trouble accessing your account or using the app.",
  },
  {
    title: "Complaints and feedback",
    description:
      "Tell us about a service problem or share feedback that can help us improve AW Delivery.",
  },
];

const faqs = [
  {
    question: "What should I include when contacting support?",
    answer:
      "Include the phone number used for the request, your order reference if available, and a short description of the issue. Share only the information needed to help us identify and resolve the problem.",
  },
  {
    question: "What if my payment is successful but my order is not updated?",
    answer:
      "Contact us by email or phone and include the order reference and payment transaction reference, if available. Never send your card PIN, CVV, password, or one-time password.",
  },
  {
    question: "How do I report a delivery problem?",
    answer:
      "Contact our support team and provide your order reference, the delivery issue, and a safe way for us to reach you.",
  },
  {
    question: "Can I contact support about my account?",
    answer:
      "Yes. Use the email or phone number below and describe the account access problem. Do not send your password or verification codes.",
  },
];

export default function SupportPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -right-40 top-48 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <a href="https://awdelivery.cloud" className="flex items-center gap-3" aria-label="AW Delivery home">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-400 font-black text-slate-950 shadow-lg shadow-cyan-500/20">
              AW
            </span>
            <span>
              <span className="block text-lg font-extrabold tracking-tight text-white">AW Delivery</span>
              <span className="block text-xs text-slate-400">Customer care</span>
            </span>
          </a>
          <span className="hidden rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-semibold text-cyan-200 sm:inline-flex">
            We’re here to help
          </span>
        </header>

        <section className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-300">AW Delivery support</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight text-white sm:text-6xl">
              How can we help you today?
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Need help with an order, payment, rider request, delivery tracking or your account?
              Contact our support team and tell us what happened. We’ll do our best to assist.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:autawaziridelivery@gmail.com"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              >
                Email support
              </a>
              <a
                href="tel:+2348100415118"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
              >
                Call support
              </a>
            </div>
          </div>

          <aside className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20 backdrop-blur sm:p-8">
            <p className="text-sm font-semibold text-cyan-200">Contact AW Delivery</p>
            <h2 className="mt-3 text-2xl font-bold text-white">Talk to our team</h2>
            <p className="mt-3 leading-7 text-slate-400">
              Choose the contact method that works best for you. For faster assistance, include your order reference when you have one.
            </p>
            <div className="mt-7 space-y-5">
              <div className="border-t border-white/10 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Email</p>
                <a className="mt-2 inline-block break-all text-base font-semibold text-cyan-300 hover:text-cyan-200" href="mailto:autawaziridelivery@gmail.com">
                  autawaziridelivery@gmail.com
                </a>
              </div>
              <div className="border-t border-white/10 pt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone / WhatsApp</p>
                <a className="mt-2 inline-block text-xl font-semibold text-white hover:text-cyan-200" href="tel:+2348100415118">
                  +234 810 041 5118
                </a>
                <p className="mt-1 text-sm text-slate-500">Tap to call. WhatsApp availability depends on the number’s WhatsApp registration.</p>
              </div>
            </div>
          </aside>
        </section>

        <section className="border-t border-white/10 py-12 sm:py-16" aria-labelledby="support-topics">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">What we can help with</p>
            <h2 id="support-topics" className="mt-3 text-3xl font-extrabold tracking-tight text-white">Support for your delivery experience</h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic, index) => (
              <article key={topic.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-300/10 text-sm font-extrabold text-cyan-200">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{topic.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{topic.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-white/10 py-12 sm:py-16" aria-labelledby="support-faq">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">Helpful information</p>
            <h2 id="support-faq" className="mt-3 text-3xl font-extrabold tracking-tight text-white">Frequently asked questions</h2>
          </div>
          <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] px-6">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white marker:content-none">
                  {faq.question}
                  <span aria-hidden="true" className="text-xl text-cyan-300 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="my-10 rounded-3xl border border-cyan-300/20 bg-cyan-300/[0.07] p-6 sm:p-9">
          <h2 className="text-2xl font-bold text-white">Before you contact us</h2>
          <p className="mt-3 max-w-3xl leading-7 text-slate-300">
            Please include your order reference and a clear description of the issue where possible.
            For your security, never share your password, card PIN, CVV, or one-time verification code with anyone claiming to provide support.
          </p>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            If you are reporting a payment issue, a transaction reference can help us investigate. Do not email full card details or sensitive banking credentials.
          </p>
        </section>

        <footer className="border-t border-white/10 py-8 text-sm text-slate-500">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} AW Delivery. All rights reserved.</p>
            <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">
              <a className="hover:text-cyan-300" href="https://awdelivery.cloud">Home</a>
              <a className="hover:text-cyan-300" href="/privacy-policy">Privacy Policy</a>
              <a className="hover:text-cyan-300" href="mailto:autawaziridelivery@gmail.com">Email Support</a>
            </nav>
          </div>
        </footer>
      </div>
    </main>
  );
}
