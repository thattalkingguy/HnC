import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact HangoutsNChill",
  description: "Contact the HangoutsNChill team for support, feedback and enquiries.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <section className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-emerald-400 hover:underline">← Home</Link>
        <p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">Contact HnC</p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">We’re here to help.</h1>
        <p className="mt-6 text-lg leading-8 text-slate-300">
          Contact HangoutsNChill for questions about the platform, account support, marketplace
          experiences, partnerships, privacy or other enquiries.
        </p>
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-7">
          <h2 className="text-xl font-bold">Email</h2>
          <a className="mt-3 inline-block text-lg font-semibold text-emerald-400 hover:underline"
             href="mailto:hangoutsnchill@gmail.com">hangoutsnchill@gmail.com</a>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            Please include enough detail for us to understand your enquiry. Do not email passwords,
            payment-card details or other sensitive authentication information.
          </p>
        </div>
      </section>
    </main>
  );
}
