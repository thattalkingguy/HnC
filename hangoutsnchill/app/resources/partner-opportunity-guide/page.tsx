import Link from "next/link";

export const metadata = {
  title: "How to Assess an Online Partner Opportunity | HnC",
  description:
    "A practical checklist for researching providers, understanding referral terms, checking costs and evaluating online partner opportunities responsibly.",
};

export default function PartnerOpportunityGuidePage() {
  return (
    <main className="min-h-screen bg-white px-6 py-14 text-slate-900">
      <article className="mx-auto max-w-3xl">
        <Link href="/resources" className="text-sm font-semibold text-emerald-800 hover:underline">← HnC Guides & Resources</Link>
        <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-amber-800">Opportunities • Research Guide</p>
        <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-5xl">How to assess an online partner opportunity</h1>
        <p className="mt-6 text-xl leading-8 text-slate-600">Affiliate links, referral programmes and online partner offers can introduce people to useful services. They can also be misunderstood. Research the provider and the terms before you sign up, spend money or recommend an offer to someone else.</p>

        <div className="mt-12 space-y-10 leading-8 text-slate-700">
          <section><h2 className="text-2xl font-bold text-slate-900">1. Identify the actual provider</h2><p className="mt-3">Find the company that operates the product or service. Start from its official website, check its contact and support information, and confirm that the offer is genuinely associated with that provider. A referral page or social post is not a substitute for checking the source.</p></section>
          <section><h2 className="text-2xl font-bold text-slate-900">2. Read the terms yourself</h2><p className="mt-3">Look for eligibility rules, country restrictions, age requirements, fees, payment conditions, cancellation rules and any identity checks. For a referral programme, find out what action qualifies, how referrals are tracked, when rewards are payable and what can cause a reward to be reversed.</p></section>
          <section><h2 className="text-2xl font-bold text-slate-900">3. Understand the costs and risks</h2><p className="mt-3">Separate free registration from paid services, deposits, subscriptions or transactions. If an opportunity involves investing, trading or financial products, understand that money can be lost and returns are not guaranteed. Do not borrow money or commit funds because of an income claim or a referral incentive.</p></section>
          <section><h2 className="text-2xl font-bold text-slate-900">4. Be sceptical of guaranteed-income claims</h2><p className="mt-3">No referral link can guarantee earnings. Results may depend on eligibility, customer activity, market conditions, programme rules and other factors. Treat claims of fixed or effortless income with caution, and look for the provider's written explanation rather than relying on screenshots or testimonials alone.</p></section>
          <section><h2 className="text-2xl font-bold text-slate-900">5. Protect your account and personal information</h2><p className="mt-3">Use the provider's official website or application. Create a unique password, enable available account security features and never share one-time passwords, recovery codes or banking credentials with a referrer. Be cautious if someone asks you to install unknown software or transfer funds to a personal account.</p></section>
          <section><h2 className="text-2xl font-bold text-slate-900">6. Understand how HnC links work</h2><p className="mt-3">Some HnC opportunity pages may link to external providers. When you follow an external link, the provider's own website, prices, eligibility rules, privacy practices and terms apply. Some links may be referral or affiliate links, which can mean HnC receives a commission if you take a qualifying action. That does not make the provider's offer suitable for every visitor.</p></section>
          <section><h2 className="text-2xl font-bold text-slate-900">7. Make your decision independently</h2><p className="mt-3">Compare alternatives, check current information and take time to understand what you are agreeing to. If you cannot explain the service, its costs and its risks in your own words, pause before proceeding.</p></section>
          <section className="rounded-3xl bg-[#F7F1E3] p-7"><h2 className="text-2xl font-bold text-[#173D2C]">Explore with clear eyes</h2><p className="mt-3">HnC aims to make discovery easier, not to replace your own research. Review the details of each provider before you participate.</p><Link href="/earn" className="mt-5 inline-block font-bold text-emerald-800 underline">Explore HnC partner opportunities →</Link></section>
        </div>
        <p className="mt-10 border-t border-slate-200 pt-6 text-sm leading-6 text-slate-500">This article is general educational information, not financial, legal or tax advice. Third-party services can change their terms and availability. Always verify current details directly with the provider before acting.</p>
      </article>
    </main>
  );
}
