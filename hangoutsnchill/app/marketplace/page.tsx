"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { supabase } from "@/lib/supabase";
import type { Product } from "@/lib/product";

import ProductCard from "@/components/marketplace/ProductCard";
import Button from "@/components/ui/Button";
import Loader from "@/components/ui/Loader";

type CartItem = {
  id: number;
  title: string;
  price: number;
  image_url?: string | null;
  quantity: number;
  seller_id: string;
  currency: string;
};

export default function MarketplacePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    setLoading(true);
    setLoadError(false);

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Marketplace products could not be loaded:", error);
      setProducts([]);
      setLoadError(true);
      setLoading(false);
      return;
    }

    setProducts((data as Product[]) || []);
    setLoading(false);
  }

  function addToCart(product: Product) {
    try {
      const existing = localStorage.getItem("hnc_cart");
      const cart: CartItem[] = existing ? JSON.parse(existing) : [];
      const index = cart.findIndex((item) => item.id === product.id);

      if (index >= 0) {
        cart[index].quantity++;
      } else {
        cart.push({
          id: product.id,
          title: product.title,
          image_url: product.image_url,
          price: Number(product.price),
          quantity: 1,
          seller_id: product.seller_id,
          currency: product.currency,
        });
      }

      localStorage.setItem("hnc_cart", JSON.stringify(cart));
      alert("🛒 Added to cart");
    } catch (error) {
      console.error("Could not update the HnC cart:", error);
      alert("Your cart could not be updated. Please try again.");
    }
  }

  if (loading) {
    return <Loader text="Loading Marketplace..." />;
  }

  return (
    <main className="min-h-screen bg-[#F7F1E3] px-5 py-10 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="rounded-3xl bg-slate-950 px-6 py-10 text-white shadow-sm sm:px-10 sm:py-14">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
                HangoutsNChill · Connect before Buy
              </p>
              <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
                HnC Marketplace
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Discover products and services offered by sellers on HnC.
                Browse available listings, review the details and make informed
                decisions before you buy. Sellers can introduce their offerings
                to a wider community.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/cart">
                <Button variant="success">View Cart</Button>
              </Link>
              <Link href="/marketplace/add-product">
                <Button>Add a Listing</Button>
              </Link>
            </div>
          </div>
        </section>

        {loadError ? (
          <section
            className="mt-8 rounded-3xl border border-amber-300 bg-white p-8 sm:p-10"
            role="alert"
          >
            <p className="text-sm font-bold uppercase tracking-wider text-amber-700">
              Marketplace temporarily unavailable
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              We could not load the listings.
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              This may be a temporary connection issue. No conclusion can be
              drawn about whether products are available until the listing
              service responds successfully. Please try again shortly.
            </p>
            <button
              type="button"
              onClick={loadProducts}
              className="mt-6 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-700"
            >
              Try again
            </button>
          </section>
        ) : products.length === 0 ? (
          <>
            <section className="mt-8 rounded-3xl border border-amber-200 bg-white px-6 py-10 text-center shadow-sm sm:px-10 sm:py-14">
              <div className="text-4xl" aria-hidden="true">🛍️</div>
              <p className="mt-4 text-sm font-bold uppercase tracking-wider text-amber-700">
                First listings are being welcomed
              </p>
              <h2 className="mt-2 text-3xl font-black">
                No public products are listed yet.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                The HnC Marketplace is being prepared for seller listings.
                There are currently no products available to browse or purchase
                here. We will display listings when sellers have submitted
                products and they are available on the marketplace.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  href="/marketplace/add-product"
                  className="rounded-xl bg-slate-950 px-6 py-3 font-semibold text-white transition hover:bg-slate-800"
                >
                  Submit a Product Listing
                </Link>
                <Link
                  href="/contact"
                  className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  Contact HnC
                </Link>
              </div>
            </section>

            <section className="mt-8 grid gap-5 md:grid-cols-3">
              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="text-2xl" aria-hidden="true">🔎</div>
                <h3 className="mt-3 text-lg font-bold">For buyers</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  When listings are available, read the full description,
                  confirm the seller's details, check the total price and
                  delivery or fulfilment terms, and ask questions before
                  completing a purchase.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="text-2xl" aria-hidden="true">🏪</div>
                <h3 className="mt-3 text-lg font-bold">For sellers</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Prepare an accurate product title, original photos, a clear
                  description, the correct price and currency, stock details,
                  and realistic delivery or digital fulfilment information.
                </p>
              </article>

              <article className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="text-2xl" aria-hidden="true">🛡️</div>
                <h3 className="mt-3 text-lg font-bold">Shop thoughtfully</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Do not pay outside the agreed checkout process based on an
                  unsolicited message. Keep transaction records and contact
                  HnC if you encounter suspicious listing activity.
                </p>
              </article>
            </section>

            <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold">What a useful listing should include</h2>
              <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                A good marketplace listing helps a buyer understand exactly
                what is being offered before making contact or placing an
                order. Sellers should provide:
              </p>
              <ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-700 sm:grid-cols-2">
                <li className="rounded-xl bg-slate-50 p-4">A specific, accurate product or service name.</li>
                <li className="rounded-xl bg-slate-50 p-4">Clear photos that represent the actual item.</li>
                <li className="rounded-xl bg-slate-50 p-4">A complete description, including condition or key specifications.</li>
                <li className="rounded-xl bg-slate-50 p-4">A visible price, currency and any additional charges.</li>
                <li className="rounded-xl bg-slate-50 p-4">Stock or availability information that is kept up to date.</li>
                <li className="rounded-xl bg-slate-50 p-4">Delivery, collection or digital fulfilment details.</li>
              </ul>
            </section>
          </>
        ) : (
          <>
            <div className="mb-6 mt-10 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-amber-700">
                  Available listings
                </p>
                <h2 className="mt-1 text-2xl font-bold">
                  Explore the Marketplace
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Review each listing's description, price and fulfilment terms
                  before placing an order.
                </p>
              </div>
              <p className="text-sm font-semibold text-slate-600">
                {products.length} {products.length === 1 ? "listing" : "listings"}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
