import Link from "next/link";
import Logo from "./Logo";

const footerColumns = [
  {
    title: "System",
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
      { label: "Multi-Outlet Brands", href: "#" },
      { label: "Breweries & Pubs", href: "#" },
      { label: "QSR Chains", href: "#" },
      { label: "Growing Groups", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "The Partnership", href: "/partnership" },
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
    <footer className="border-t border-white/[0.04] pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-6">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Logo variant="mono-white" size={28} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/25">
              The operating system for modern restaurants. From chaos to clarity.
            </p>
            <div className="mt-6 flex gap-5">
              {["Twitter", "LinkedIn", "Instagram"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-[12px] font-medium text-white/20 transition-colors hover:text-[#E8692A]"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/30">
                {column.title}
              </h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-white/20 transition-colors hover:text-white/50"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/[0.04] pt-8 sm:flex-row">
          <p className="text-[12px] text-white/15">
            &copy; {new Date().getFullYear()} Digitory Technologies. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-[12px] text-white/15 hover:text-white/30"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-[12px] text-white/15 hover:text-white/30"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
