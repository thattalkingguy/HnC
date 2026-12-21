import Link from "next/link";

export const metadata = {
  title: "HnC Community | HangoutsNChill",
  description:
    "Explore ways to learn, connect and participate across the HangoutsNChill ecosystem.",
};

const pathways = [
  {
    title: "Learn with HnC Academy",
    description:
      "Explore practical learning opportunities and courses from established education providers. Course availability, fees and certificates depend on each provider.",
    href: "/academy",
    action: "Explore Academy",
  },
  {
    title: "Discover events",
    description:
      "Browse event information published on HnC, including event details and ticketing information where available.",
    href: "/events",
    action: "Explore Events",
  },
  {
    title: "Explore the Marketplace",
    description:
      "Discover products and services listed by participating sellers. Product availability and seller terms may vary.",
    href: "/marketplace",
    action: "Visit Marketplace",
  },
  {
    title: "Meet HnC creators",
    description:
      "The creator directory is being prepared. Profiles will be published when creators have submitted and approved their information.",
    href: "/creators",
    action: "Creator Directory",
  },
];

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900">
      <div className="mx-auto max-w-6xl">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700">People • Ideas • Opportunities</p>
          <h1 className="mt-3 text-4xl font-bold">The HangoutsNChill Community</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            HnC brings together learning, events, creators, products and practical opportunities.
            This community hub helps visitors find the parts of the platform that match their
            interests and take part at their own pace.
          </p>
          <Link href="/auth/signup" className="mt-7 inline-block rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white">
            Create an HnC account
          </Link>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">Ways to take part</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {pathways.map((pathway) => (
              <article key={pathway.href} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-bold">{pathway.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{pathway.description}</p>
                <Link href={pathway.href} className="mt-5 inline-block font-semibold text-blue-700 underline">
                  {pathway.action} →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-3xl bg-slate-900 p-8 text-white">
          <h2 className="text-2xl font-bold">Have a question or collaboration idea?</h2>
          <p className="mt-3 leading-7 text-slate-300">
            Contact the HnC team with feedback, support questions or partnership enquiries.
          </p>
          <Link href="/contact" className="mt-5 inline-block font-semibold text-emerald-300 underline">
            Contact HangoutsNChill →
          </Link>
        </section>
      </div>
    </main>
  );
}
