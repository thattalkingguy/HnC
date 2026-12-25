
import Link from "next/link";
import type { Metadata } from "next";
import { createClient } from "@supabase/supabase-js";

import MarketplaceClient from "./MarketplaceClient";
import Button from "@/components/ui/Button";
import type { Product } from "@/lib/product";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/marketplace" },
};

export default async function MarketplacePage() {
  let initialProducts: Product[] = [];
  let initialLoadError = false;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    initialLoadError = true;
  } else {
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("status", "published")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Marketplace server listing query failed:", error);
      initialLoadError = true;
    } else {
      initialProducts = (data as Product[]) || [];
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F1E3] px-5 py-10 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="rounded-3xl bg-slate-950 px-6 py-10 text-white shadow-sm sm:px-10 sm:py-14">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-300">
                HangoutsNChill · Connect Before Buy
              </p>

              <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
                HnC Marketplace
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Discover products and services offered by participating
                sellers on HangoutsNChill. Compare listing details, review
                seller information, understand pricing and fulfilment terms,
                and make informed decisions before placing an order. Sellers
                can present their offerings to a wider community with clear,
                accurate product information.
              </p>

              <p className="mt-4 max-w-3xl leading-7 text-slate-300">
                Browse available listings below. You can review products
                before adding them to your cart, or learn how to prepare a
                useful listing if you are a seller.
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
        </header>

        <MarketplaceClient
          initialProducts={initialProducts}
          initialLoadError={initialLoadError}
        />
      </div>
    </main>
  );
}
