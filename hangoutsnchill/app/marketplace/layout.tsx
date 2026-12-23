import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/marketplace" },
  title: "HnC Marketplace | Discover Products & Services",
  description: "Discover products and services listed by participating sellers on the HangoutsNChill Marketplace. Review listing details and seller information before ordering.",
};

export default function MarketplaceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
