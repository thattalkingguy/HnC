import Link from "next/link";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Marketplace", href: "/marketplace" },
      { label: "Academy", href: "/academy" },
      { label: "Events", href: "/events" },
      { label: "Guides & Resources", href: "/resources" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "HnC Community", href: "/community" },
      { label: "Creator Directory", href: "/creators" },
      { label: "Earn", href: "/earn" },
      { label: "Investment Hub", href: "/invest" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About HnC", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-12 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <Link href="/" className="inline-block rounded-sm focus:outline-none focus:ring-2 focus:ring-emerald-400">
              <span className="text-2xl font-bold text-white">HangoutsNChill</span>
            </Link>
            <p className="mt-4 max-w-xs leading-7 text-gray-400">
              Connect Before Buy. Discover products, learning resources,
              events and opportunities across the HnC ecosystem.
            </p>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="font-semibold">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-400 transition hover:text-white hover:underline focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-gray-700 pt-6 text-sm text-gray-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} HangoutsNChill. All rights reserved.</p>
          <p>Connect Before Buy.</p>
        </div>
      </div>
    </footer>
  );
}
