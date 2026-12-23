import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/resources" },
  title: "HnC Guides & Resources | HangoutsNChill",
  description:
    "Practical guides for buying and selling through online marketplaces, evaluating partner opportunities and planning event experiences.",
};

const guides = [
  {
    title: "A practical guide to buying through an online marketplace",
    description:
      "A step-by-step checklist for reviewing a listing, understanding delivery, checking seller information and keeping a clear transaction record.",
    href: "/resources/marketplace-buying-guide",
    category: "Marketplace",
  },
  {
    title: "How to prepare a useful product listing",
    description:
      "Learn how clear titles, accurate descriptions, honest images, stock details and delivery information help buyers make informed decisions.",
    href: "/resources/product-listing-guide",
    category: "For Sellers",
  },
  {
    title: "How to assess an online partner opportunity",
    description:
      "A practical framework for checking the provider, understanding the terms, evaluating costs and avoiding unrealistic income promises.",
    href: "/resources/partner-opportunity-guide",
    category: "Opportunities",
  },
];

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#F7F1E3] px-6 py-16 text-slate-900">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-semibold text-emerald-800 hover:underline">← HnC Home</Link>
        <p className="mt-10 text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">HnC Knowledge Corner</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-tight sm:text-6xl">Useful knowledge for better decisions.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700">
          The HnC Guides & Resources section shares practical information to help people navigate
          online buying, prepare clearer product listings and assess third-party opportunities.
          The aim is simple: make discovery more informed before people take action.
        </p>

        <section className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <article key={guide.href} className="flex flex-col rounded-3xl border border-[#E4D9C3] bg-white p-7 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-800">{guide.category}</p>
              <h2 className="mt-4 text-2xl font-black leading-tight">{guide.title}</h2>
              <p className="mt-4 flex-1 leading-7 text-slate-600">{guide.description}</p>
              <Link href={guide.href} className="mt-7 inline-block font-bold text-emerald-800 underline underline-offset-4">Read the guide →</Link>
            </article>
          ))}
        </section>

        <section className="mt-14 rounded-3xl bg-[#173D2C] p-8 text-white sm:p-10">
          <h2 className="text-2xl font-black">Connect before you buy.</h2>
          <p className="mt-3 max-w-2xl leading-7 text-white/80">
            Use the information in each listing and communicate with the seller or provider where
            appropriate. Check the details that matter to your decision before making a payment.
          </p>
          <Link href="/marketplace" className="mt-6 inline-block rounded-full bg-[#D9C28A] px-6 py-3 font-bold text-[#173D2C]">Explore the HnC Marketplace</Link>
        </section>
      </div>
    </main>
  );
}
