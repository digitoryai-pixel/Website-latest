import Link from "next/link";

const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Order Engine", href: "#" },
      { label: "Kitchen Intelligence", href: "#" },
      { label: "Inventory Control", href: "#" },
      { label: "Owner Dashboard", href: "#" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Multi-outlet Brands", href: "#" },
      { label: "Breweries & Pubs", href: "#" },
      { label: "QSR Chains", href: "#" },
      { label: "Growing Groups", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Partnership Approach", href: "/partnership" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#demo" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "#" },
      { label: "Case Studies", href: "#" },
      { label: "Support", href: "#" },
      { label: "System Status", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-white">Digitory</span>
              <span className="ml-1 h-2 w-2 rounded-full bg-[#e94560]"></span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Restaurant Operating System.
              <br />
              From chaos to clarity.
            </p>
            {/* Social links */}
            <div className="mt-6 flex gap-4">
              {["Twitter", "LinkedIn", "Instagram"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-sm text-gray-500 transition-colors hover:text-white"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Columns */}
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-400">
                {column.title}
              </h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-500 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Digitory. All rights reserved.
          </p>
          <div className="mt-4 flex gap-6 sm:mt-0">
            <a href="#" className="text-sm text-gray-500 hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-500 hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
