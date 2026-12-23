import Link from "next/link";

export const metadata = {
  title: "How to Prepare a Useful Product Listing | HnC",
  description:
    "A practical seller guide to writing accurate product titles, descriptions, prices, stock information, images and delivery details.",
};

export default function ProductListingGuidePage() {
  return (
    <main className="min-h-screen bg-white px-6 py-14 text-slate-900">
      <article className="mx-auto max-w-3xl">
        <Link href="/resources" className="text-sm font-semibold text-emerald-800 hover:underline">← HnC Guides & Resources</Link>
        <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-amber-800">For Sellers • Marketplace Guide</p>
        <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-5xl">How to prepare a useful product listing</h1>
        <p className="mt-6 text-xl leading-8 text-slate-600">A clear listing answers the questions a buyer is likely to ask before they contact you. Accurate information reduces confusion and helps customers compare products fairly.</p>

        <div className="mt-12 space-y-10 leading-8 text-slate-700">
          <section><h2 className="text-2xl font-bold text-slate-900">Choose a specific title</h2><p className="mt-3">Name the product clearly. Include the brand, model, size, quantity or defining feature when relevant. Avoid vague titles such as “Best product” or keyword strings that do not help a buyer identify the item.</p></section>
          <section><h2 className="text-2xl font-bold text-slate-900">Write a complete description</h2><p className="mt-3">Explain what the product is, what it does, what is included and who it may suit. State important specifications, materials, dimensions, compatibility, condition and known limitations. If an item is used, refurbished, perishable or made to order, say so clearly.</p></section>
          <section><h2 className="text-2xl font-bold text-slate-900">Use honest, useful images</h2><p className="mt-3">Use images that represent the actual product. Show relevant angles and details, keep the subject easy to see and avoid images that imply accessories or features that are not included. Only upload images you own or are permitted to use.</p></section>
          <section><h2 className="text-2xl font-bold text-slate-900">Set a clear price and currency</h2><p className="mt-3">Enter the price accurately and select the correct currency. Explain any additional costs that a buyer may need to pay, such as delivery or customisation. If the price depends on size, quantity or another variable, explain how the final price is determined.</p></section>
          <section><h2 className="text-2xl font-bold text-slate-900">Keep stock and availability current</h2><p className="mt-3">Update stock when items sell out or new inventory arrives. For products with expiry dates, freshness considerations or limited availability, provide accurate notes and update them when circumstances change. Do not advertise stock you cannot reasonably supply.</p></section>
          <section><h2 className="text-2xl font-bold text-slate-900">Explain delivery before an order</h2><p className="mt-3">State whether the item is physical or digital and explain the delivery method. For physical products, provide the locations served, dispatch expectations and any delivery charges. For digital products, explain the file or access format and how the buyer receives it.</p></section>
          <section><h2 className="text-2xl font-bold text-slate-900">Respond clearly and keep records</h2><p className="mt-3">Answer buyer questions accurately and avoid promising delivery dates or product results you cannot guarantee. Keep records of orders, payments, dispatch and customer communication so that you can resolve questions consistently.</p></section>
          <section className="rounded-3xl bg-[#F7F1E3] p-7"><h2 className="text-2xl font-bold text-[#173D2C]">A better listing builds confidence</h2><p className="mt-3">The strongest product page is not the one with the most exaggerated claims. It is the one that gives a buyer enough accurate information to decide whether the product meets their needs.</p><Link href="/dashboard" className="mt-5 inline-block font-bold text-emerald-800 underline">Go to your HnC dashboard →</Link></section>
        </div>
        <p className="mt-10 border-t border-slate-200 pt-6 text-sm leading-6 text-slate-500">This guide is general information for marketplace sellers. Sellers remain responsible for the accuracy of their listings, the rights to the content and images they publish, and compliance with applicable laws and platform terms.</p>
      </article>
    </main>
  );
}
