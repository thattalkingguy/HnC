import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/about" },
  title: "About HangoutsNChill",
  description:
    "Learn about HangoutsNChill, a digital ecosystem for people, ideas and opportunities.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <article className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-emerald-400 hover:underline">← Home</Link>
        <p className="mt-10 text-sm font-bold uppercase tracking-widest text-emerald-400">About HnC</p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">People. Ideas. Opportunities.</h1>
        <p className="mt-6 text-lg leading-8 text-slate-300">
          HangoutsNChill (HnC) is a digital ecosystem built to help people discover useful resources,
          connect with communities, learn practical skills, explore products and services, and find
          opportunities to create and grow.
        </p>
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl font-bold">What you can explore</h2>
          <p className="leading-7 text-slate-300">
            HnC brings together a marketplace, learning resources, creator discovery, community
            experiences, event information, and selected partner opportunities. Each service has
            its own features and may have additional terms.
          </p>
          <p className="leading-7 text-slate-300">
            Our aim is to make discovery and participation more useful, accessible, and transparent.
            We identify third-party services and partner offers where relevant so visitors can
            understand when they are leaving HnC or engaging with an external provider.
          </p>
        </section>
        <section className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-7">
          <h2 className="text-2xl font-bold">Get in touch</h2>
          <p className="mt-3 text-slate-300">Questions, feedback or partnership enquiries are welcome.</p>
          <Link href="/contact" className="mt-5 inline-block font-semibold text-emerald-400 hover:underline">Contact HangoutsNChill →</Link>
        </section>
      </article>
    </main>
  );
}
