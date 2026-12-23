import Link from "next/link";

export const metadata = {
  title: "A Practical Guide to Buying Through an Online Marketplace | HnC",
  description:
    "A buyer checklist for reviewing product details, seller information, pricing, delivery and transaction records before ordering online.",
};

export default function MarketplaceBuyingGuidePage() {
  return (
    <main className="min-h-screen bg-white px-6 py-14 text-slate-900">
      <article className="mx-auto max-w-3xl">
        <Link href="/resources" className="text-sm font-semibold text-emerald-800 hover:underline">← HnC Guides & Resources</Link>
        <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-amber-800">Marketplace • Buyer Guide</p>
        <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-5xl">A practical guide to buying through an online marketplace</h1>
        <p className="mt-6 text-xl leading-8 text-slate-600">
          Online marketplaces make it easier to discover products from different sellers. A good
          purchase still depends on checking the details, understanding delivery and keeping a
          record of what was agreed.
        </p>

        <div className="mt-12 space-y-10 leading-8 text-slate-700">
          <section>
            <h2 className="text-2xl font-bold text-slate-900">1. Read the complete listing</h2>
            <p className="mt-3">Start with the product title and description. Confirm the exact item, size, model, quantity, condition and any limitations. If a detail is important to your decision but is not stated, ask the seller before ordering. Do not rely on a photograph alone to establish specifications or condition.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-slate-900">2. Check the seller and availability</h2>
            <p className="mt-3">Review the seller information shown on the marketplace and check whether the item is still available. For products with limited stock, freshness dates or availability windows, confirm those details before payment. A listing can become outdated when a seller's inventory changes.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-slate-900">3. Understand the full price</h2>
            <p className="mt-3">Check the displayed price and currency. Ask whether delivery, handling, installation or other charges apply. If you are comparing sellers, compare the full cost of receiving the item rather than the headline price alone. Keep a copy of the listing and any final price confirmation.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-slate-900">4. Confirm how delivery works</h2>
            <p className="mt-3">Physical products may require a delivery address, delivery fee and estimated dispatch or arrival period. Digital products may use a download or another electronic delivery method. Understand what you will receive, how you will receive it and what to do if delivery does not happen as agreed.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-slate-900">5. Ask questions before paying</h2>
            <p className="mt-3">Use clear, specific questions. For example: Is this the exact model shown? Is the item new or used? What is included? When can it be dispatched? What is the seller's process for handling a damaged or incorrect item? Save the responses that affect your purchase decision.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-slate-900">6. Keep your transaction record</h2>
            <p className="mt-3">Keep the order reference, receipt, payment confirmation, listing details and relevant messages. If a problem occurs, these records help explain what was advertised, what was agreed and what was paid. Use the marketplace's stated support or dispute process where one is available.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-slate-900">7. Make a considered decision</h2>
            <p className="mt-3">Be cautious of pressure to pay immediately, requests to move to unusual payment channels or offers that seem inconsistent with the listing. Never share passwords, one-time codes or full payment-card details with a seller. If something is unclear, pause and verify it first.</p>
          </section>
          <section className="rounded-3xl bg-[#F7F1E3] p-7">
            <h2 className="text-2xl font-bold text-[#173D2C]">The HnC approach: Connect Before Buy</h2>
            <p className="mt-3">A marketplace works best when buyers can understand what is offered and sellers can communicate clearly. Take time to review the information, ask relevant questions and keep the details of your agreement.</p>
            <Link href="/marketplace" className="mt-5 inline-block font-bold text-emerald-800 underline">Explore the HnC Marketplace →</Link>
          </section>
        </div>
        <p className="mt-10 border-t border-slate-200 pt-6 text-sm leading-6 text-slate-500">This guide provides general shopping information. Product availability, seller terms, delivery arrangements and transaction protections vary by listing and provider. Review the applicable terms before purchasing.</p>
      </article>
    </main>
  );
}
