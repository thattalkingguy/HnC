"use client";

import { useState } from "react";

export const metadata = { title: "HnC Investment Hub | Learn Before You Invest", description: "Explore investment education, platform information and published market updates through HangoutsNChill. Understand the risks before making financial decisions." };


const ANDROID_LINK =
  "https://play.google.com/store/apps/details?id=com.invest.bamboo&referrer=hnc9oclock";

const IOS_LINK = "https://apps.apple.com/app/id1474833078";

const REFERRAL_CODE = "HNC9OCLOCK";

export default function InvestPage() {
  const [copied, setCopied] = useState(false);

  async function copyReferralCode() {
    try {
      await navigator.clipboard.writeText(REFERRAL_CODE);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.15),transparent_35%)]" />

        <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
              HnC Investment Hub
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Start your investment journey with HnC.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Explore investing in the U.S. and Nigerian stock markets and
              discover other investment opportunities available through
              Bamboo.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-slate-200">
                U.S. Stocks
              </span>

              <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-slate-200">
                Nigerian Stocks
              </span>

              <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-slate-200">
                Investment Education
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* BAMBOO REFERRAL */}
      <section className="mx-auto max-w-6xl px-6 pb-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 shadow-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
              HnC × Bamboo
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Join Bamboo and explore investing.
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              Use the HnC referral code when creating your Bamboo account.
              Bamboo provides access to investment products including U.S.
              and Nigerian stocks.
            </p>

            <div className="mt-7 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-5">
              <p className="text-sm text-slate-300">Your HnC referral code</p>

              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex-1 rounded-xl bg-slate-950 px-4 py-3 font-mono text-lg font-bold tracking-wider text-emerald-300">
                  {REFERRAL_CODE}
                </div>

                <button
                  type="button"
                  onClick={copyReferralCode}
                  className="rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  {copied ? "Copied!" : "Copy Code"}
                </button>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={ANDROID_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white px-5 py-3 text-center font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Get Bamboo — Android
              </a>

              <a
                href={IOS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-center font-semibold text-white transition hover:bg-white/15"
              >
                Get Bamboo — iPhone
              </a>
            </div>
          </div>

          {/* HOW IT WORKS */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
              How it works
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Learn before you invest.
            </h2>

            <div className="mt-7 space-y-6">
              <div className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500 font-bold">
                  1
                </div>

                <div>
                  <h3 className="font-semibold">Create your account</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    Download Bamboo and use the HnC referral code during
                    registration.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500 font-bold">
                  2
                </div>

                <div>
                  <h3 className="font-semibold">Fund your account</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    Complete Bamboo&apos;s required verification and funding
                    process.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500 font-bold">
                  3
                </div>

                <div>
                  <h3 className="font-semibold">Explore investments</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    Research available investment products and make decisions
                    based on your own goals and risk tolerance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DANGOTE PETROLEUM REFINERY — CURRENT INVESTOR INFORMATION */}
      <section id="dangote-refinery" className="border-y border-white/10 bg-slate-900/60">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">
              HnC Investment Information · Updated 21 December 2026
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Dangote Petroleum Refinery &amp; Petrochemicals FZE
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              Dangote Petroleum Refinery is now a listed company on the Nigerian Exchange (NGX).
              Its shares trade on the Main Board under the symbol <strong className="text-white">DANGREF</strong>.
              The initial public offer has closed; investors can no longer subscribe to that IPO.
              Any purchase or sale after listing is a secondary-market transaction subject to
              market prices, broker access, liquidity and applicable rules.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-xs uppercase tracking-wider text-slate-400">NGX symbol</p>
              <p className="mt-2 text-2xl font-bold text-white">DANGREF</p>
              <p className="mt-1 text-xs text-slate-400">Main Board · Oil &amp; Gas</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-xs uppercase tracking-wider text-slate-400">Listing price</p>
              <p className="mt-2 text-2xl font-bold text-white">₦525.00</p>
              <p className="mt-1 text-xs text-slate-400">Per share · 1 Dec 2026</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-xs uppercase tracking-wider text-slate-400">Latest NGX profile price</p>
              <p className="mt-2 text-2xl font-bold text-white">₦530.00</p>
              <p className="mt-1 text-xs text-slate-400">Trade data through 18 Dec 2026</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <p className="text-xs uppercase tracking-wider text-slate-400">Proposed interim dividend</p>
              <p className="mt-2 text-2xl font-bold text-white">₦16.00</p>
              <p className="mt-1 text-xs text-slate-400">Per ordinary share · subject to approval</p>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-bold text-white">IPO and listing: what happened</h3>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-slate-400">Offer opened</dt><dd className="text-right font-semibold text-white">14 September 2026</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-slate-400">Offer closed</dt><dd className="text-right font-semibold text-white">27 October 2026</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-slate-400">Offer price</dt><dd className="text-right font-semibold text-white">₦525 per share</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-slate-400">Minimum subscription</dt><dd className="text-right font-semibold text-white">10 shares · ₦5,250</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-slate-400">IPO shares allotted</dt><dd className="text-right font-semibold text-white">5.33 billion</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-slate-400">Total shares admitted to NGX</dt><dd className="text-right font-semibold text-white">125,458,915,901</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Listing date / ticker</dt><dd className="text-right font-semibold text-white">1 Dec 2026 · DANGREF</dd>
                </div>
              </dl>
              <p className="mt-5 text-xs leading-5 text-slate-400">
                NGX Group reported ₦5.85 trillion in IPO subscriptions against the initial
                ₦2.15 trillion offer size. Following the approved basis of allotment, 5.33 billion
                shares valued at approximately ₦2.798 trillion were allotted.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] p-6">
              <h3 className="text-xl font-bold text-white">Proposed ₦16 interim dividend</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                The company announced a proposed interim dividend of ₦16.00 per ordinary share
                for the period ended 30 September 2026. It is subject to formal approval and
                applicable withholding tax.
              </p>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-slate-400">Qualification</dt><dd className="text-right font-semibold text-white">15 January 2027</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-slate-400">Register closure</dt><dd className="text-right font-semibold text-white">18–22 January 2027</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Scheduled payment</dt><dd className="text-right font-semibold text-white">29 January 2027</dd>
                </div>
              </dl>
              <p className="mt-5 text-xs leading-5 text-slate-400">
                The company says payment will be electronic. Eligible shareholders should ensure
                their names appear on the register on the qualification date and complete
                e-dividend registration with the registrar or their bank. Dates and payment remain
                subject to the company's formal corporate-action terms.
              </p>
              <p className="mt-4 text-xs text-slate-300">
                Registrar: Coronation Registrars Limited · 0201 227 2570 ·
                customercare@coronationregistrars.com
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <h3 className="text-xl font-bold text-white">Latest published financial results</h3>
            <p className="mt-2 text-sm text-slate-400">
              Unaudited nine-month results for the period ended 30 September 2026, published
              1 December 2026 and reviewed by Deloitte &amp; Touche.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div><p className="text-xs text-slate-400">Revenue</p><p className="mt-1 text-2xl font-bold text-white">₦30.74tn</p></div>
              <div><p className="text-xs text-slate-400">Profit after tax</p><p className="mt-1 text-2xl font-bold text-white">₦6.46tn</p></div>
              <div><p className="text-xs text-slate-400">Earnings per share</p><p className="mt-1 text-2xl font-bold text-white">₦53.78</p></div>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-400">
              These are company-reported unaudited figures for the stated nine-month period,
              not a forecast or guarantee of future performance.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-amber-400/20 bg-amber-400/[0.07] p-6">
            <h3 className="font-semibold text-amber-300">Important: the IPO is closed</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Do not pay anyone claiming to accept new applications for the 2026 IPO or promising
              guaranteed allotment. If you applied during the offer, contact the bank, investment
              app or broker you used for your personal allotment, refund or share-credit status.
              For a new investment, speak to a licensed stockbroker and check the current NGX
              market price and official company disclosures before making a decision.
            </p>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-bold text-white">Official information and market references</h3>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <a href="https://refinery.dangote.com/investors-relations/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-4">Dangote Investor Relations →</a>
              <a href="https://refinery.dangote.com/listing-page/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-4">Official listing announcement →</a>
              <a href="https://refinery.dangote.com/interim-dividend-page/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-4">Dividend announcement and dates →</a>
              <a href="https://refinery.dangote.com/q3-2026-financial-statements-page/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-4">Nine-month financial results →</a>
              <a href="https://ngxgroup.com/exchange/data/company-profile/?directory=companydirectory&isin=NGDANGREF000" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-4">NGX DANGREF company profile →</a>
              <a href="https://ipo.dangote.com/lite" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-4">Closed IPO information and applicant guidance →</a>
              <a href="https://ngxgroup.com/dangote-refinery-listing-boosts-ngx-capitalisation-by-%E2%82%A665-87-trillion/" target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline underline-offset-4">NGX listing and IPO statistics →</a>
            </div>
            <p className="mt-5 text-xs leading-5 text-slate-500">
              Market-price reference: NGX company profile data retrieved 20 December 2026,
              with the latest trade shown for 18 December 2026. NGX states that its market data
              is delayed by at least 30 minutes. The displayed ₦530.00 is a dated reference,
              not a live quote. Prices can change during every trading session.
            </p>
          </div>
        </div>
      </section>

      {/* DISCLOSURE */}
      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-9">
          <h2 className="text-xl font-bold">
            HnC Affiliate & Investment Disclosure
          </h2>

          <div className="mt-4 space-y-4 text-sm leading-6 text-slate-400">
            <p>
              HnC may receive a referral reward from Bamboo when eligible users
              register using the HnC referral code and meet Bamboo&apos;s
              referral-program requirements.
            </p>

            <p>
              The Bamboo referral relationship does not guarantee investment
              returns, profits, IPO allocation, or any particular financial
              outcome.
            </p>

            <p>
              Investment products involve risk. Always review the relevant
              terms, fees, prospectus, and regulatory information before
              investing. Make investment decisions based on your own
              circumstances and risk tolerance.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} HangoutsNChill. Learn. Connect. Grow.
      </footer>
    </main>
  );
}