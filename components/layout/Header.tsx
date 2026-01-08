"use client";

import Link from "next/link";
import { useState } from "react";
import { mainNav, companyNav } from "@/lib/utils";
import Button from "@/components/common/Button";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="text-lg sm:text-xl font-semibold text-[rgb(var(--color-primary))] hover:opacity-80 transition">
          NTANGLENET
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-800">
          {mainNav.map((item) => (
            <Link
              key={item.name}
              href={item.path}
              className="hover:text-[rgb(var(--color-primary))] transition"
            >
              {item.name}
            </Link>
          ))}

          {/* Company Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCompanyOpen(true)}
            onMouseLeave={() => setCompanyOpen(false)}
          >
            <button className="flex items-center gap-1 hover:text-[rgb(var(--color-primary))] transition">
              Company 
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <AnimatePresence>
              {companyOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 top-full -translate-x-1/2 w-72 mt-2 rounded-xl bg-white shadow-xl border border-gray-200 p-4"
                >
                  <p className="mb-3 text-xs font-semibold text-gray-500 uppercase">
                    Company
                  </p>
                  <div className="space-y-2">
                    {companyNav.map((item) => (
                      <Link
                        key={item.title}
                        href={item.path}
                        className="block rounded-lg p-3 hover:bg-gray-50 transition"
                      >
                        <p className="text-sm font-medium text-gray-900">{item.title}</p>
                        <p className="text-xs text-gray-600 mt-1">{item.description}</p>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Link href="/get-demo">
            <Button>Get Demo</Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-gray-600 hover:text-[rgb(var(--color-primary))] transition"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden border-t border-gray-200 bg-white"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
              {mainNav.map((item) => (
                <Link
                  key={item.name}
                  href={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-gray-800 hover:text-[rgb(var(--color-primary))] transition font-medium"
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Company Links */}
              <div className="border-t border-gray-200 pt-4">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Company</p>
                {companyNav.map((item) => (
                  <Link
                    key={item.title}
                    href={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-gray-800 hover:text-[rgb(var(--color-primary))] transition"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>

              {/* Mobile CTA */}
              <div className="pt-4">
                <Link href="/get-demo" onClick={() => setMobileMenuOpen(false)}>
                  <Button>Get Demo</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

