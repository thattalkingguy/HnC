
export const metadata = { title: "Explore Temu Deals | HnC Earn", description: "Explore Temu shopping promotions through HangoutsNChill and review current offer terms directly with the provider." };

export default function TemuEarnPage() {
  const temuUrl = "https://temu.to/k/evoluh1tc32";

  return (
    <main className="min-h-screen bg-[#F7F1E3] p-8 text-gray-900">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
          HnC90Clock • Shopping & Deals
        </p>

        <div className="mt-4 rounded-3xl bg-black p-8 text-white shadow-xl md:p-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">
            HnC × Temu
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-6xl">
            Explore Current Temu Deals
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-300">
            Discover Temu shopping deals and promotional offers through
            HnC90Clock.
          </p>

          <p className="mt-6 max-w-2xl leading-7 text-gray-300">
            Promotions, coupon values, eligibility and delivery terms can change by account,
            location and campaign. Check the current offer shown by Temu before placing an order.
            HnC does not set or guarantee third-party prices, discounts or availability.
          </p>

          <a
            href={temuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-2xl bg-amber-400 px-8 py-4 text-lg font-bold text-black transition hover:bg-amber-300"
          >
            Unlock Temu Deal →
          </a>
        </div>

        <section className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold">
            How it works
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div>
              <div className="text-3xl">1️⃣</div>
              <h3 className="mt-3 font-bold">Open the deal</h3>
              <p className="mt-2 text-gray-600">
                Use the HnC Temu link to access the promotion.
              </p>
            </div>

            <div>
              <div className="text-3xl">2️⃣</div>
              <h3 className="mt-3 font-bold">Use the code</h3>
              <p className="mt-2 text-gray-600">
                Apply the promotional code where eligible.
              </p>
            </div>

            <div>
              <div className="text-3xl">3️⃣</div>
              <h3 className="mt-3 font-bold">Shop</h3>
              <p className="mt-2 text-gray-600">
                Complete your purchase directly through Temu.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-amber-200 bg-amber-50 p-6">
          <h2 className="font-bold">
            HnC90Clock Affiliate Disclosure
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-700">
            HnC may earn a commission from qualifying purchases or
            promotional activities completed through eligible affiliate
            links. Offers, discounts, eligibility, coupon values and
            promotional terms are determined by Temu and may change.
          </p>
        </section>

        <div className="mt-8">
          <a
            href="/earn"
            className="font-semibold text-gray-900 underline"
          >
            ← Back to HnC Earn
          </a>
        </div>
      </div>
    </main>
  );
}