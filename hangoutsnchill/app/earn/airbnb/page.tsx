import Link from "next/link";

export const metadata = {
  title: "Airbnb Travel Opportunities | HangoutsNChill",
  description: "Explore Airbnb accommodation options through HangoutsNChill.",
};

const AIRBNB_REFERRAL_URL = "https://airbnb.com/rp/hnc90clock";

export default function AirbnbEarnPage() {
  return (
    <main className="min-h-screen bg-[#F7F1E3] px-6 py-16 text-gray-900">
      <article className="mx-auto max-w-4xl">
        <Link href="/earn" className="text-sm font-semibold underline">← Back to HnC Earn</Link>
        <p className="mt-10 text-sm font-bold uppercase tracking-widest text-amber-800">HnC Travel</p>
        <h1 className="mt-3 text-4xl font-black sm:text-5xl">Explore stays with Airbnb.</h1>
        <p className="mt-6 text-lg leading-8 text-gray-700">
          Discover accommodation options for trips, holidays and other travel plans through Airbnb.
          Listings, prices, availability, eligibility and booking terms are set by Airbnb and the
          individual hosts, and may change.
        </p>
        <a href={AIRBNB_REFERRAL_URL} target="_blank" rel="sponsored nofollow noopener noreferrer"
           className="mt-8 inline-block rounded-xl bg-black px-7 py-4 font-bold text-white">
          Explore Airbnb stays →
        </a>
        <section className="mt-10 rounded-2xl border border-amber-200 bg-white p-6">
          <h2 className="text-xl font-bold">Affiliate disclosure</h2>
          <p className="mt-3 leading-7 text-gray-700">
            HnC may receive compensation when visitors use an eligible referral link or complete a
            qualifying activity. This does not change the price or guarantee accommodation,
            availability, booking acceptance or any travel outcome. Review Airbnb's terms and the
            listing details before making a booking.
          </p>
        </section>
      </article>
    </main>
  );
}
