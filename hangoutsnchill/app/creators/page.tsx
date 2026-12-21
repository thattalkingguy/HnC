import Link from "next/link";

export const metadata = {
  title: "Creators | HangoutsNChill",
  description: "Discover creator opportunities and updates from HangoutsNChill.",
  robots: { index: false, follow: true },
};

export default function CreatorsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-900">
      <section className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-10 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">HnC Creators</p>
        <h1 className="mt-3 text-4xl font-bold">Creator discovery is being prepared.</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600">
          HangoutsNChill is developing a space to help visitors discover creators, their work,
          services and collaboration opportunities. Creator profiles will appear here when they
          have been submitted and approved for publication.
        </p>
        <p className="mt-4 leading-7 text-slate-600">
          We do not display sample or fictional creator profiles as real people. Check back as
          the directory develops.
        </p>
        <div className="mt-8 flex flex-wrap gap-5">
          <Link href="/community" className="font-semibold text-blue-700 underline">Explore HnC Community</Link>
          <Link href="/contact" className="font-semibold text-blue-700 underline">Contact HnC</Link>
        </div>
      </section>
    </main>
  );
}
