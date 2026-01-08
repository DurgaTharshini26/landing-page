"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-[rgb(30,74,182)] via-[rgb(20,52,140)] to-slate-950 text-white">
      {/* CTA SECTION */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
          Secure access without passwords
        </h2>

        <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl mx-auto">
          Modern identity & access security built for enterprises that demand
          simplicity, privacy, and zero trust.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="/get-demo"
            className="rounded-md bg-white px-6 sm:px-8 py-3 text-sm font-medium text-[rgb(var(--color-primary))] transition hover:bg-white/90"
          >
            Get a demo
          </Link>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="border-t border-white/10" />

      {/* FOOTER LINKS */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-14 grid gap-8 sm:gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {/* BRAND */}
        <div>
          <h3 className="text-lg font-semibold">NTANGLENT</h3>
          <p className="mt-3 text-sm text-white/70 max-w-sm">
            Passwordless identity and access security for modern enterprises.
          </p>
        </div>

        {/* PRODUCT */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide">
            Product
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <Link href={("/product#Features")} onClick={() => window.scrollTo({behavior: "smooth"})} className="hover:text-white transition">
                Features
              </Link>
            </li>
            <li>
              <Link href="/product" className="hover:text-white transition">
                Security
              </Link>
            </li>
            <li>
              <Link href="/product" className="hover:text-white transition">
                Integrations
              </Link>
            </li>
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide">
            Company
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/company/about" className="hover:text-white transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/company/howitworks" className="hover:text-white transition">
                How it works
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} NTANGLENT. All rights reserved.
      </div>
    </footer>
  );
}