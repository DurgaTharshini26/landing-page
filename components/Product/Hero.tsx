"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ProductHero() {
  return (
    <section className="bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-28 grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
        
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xs sm:text-sm font-semibold text-[rgb(var(--color-primary))] uppercase tracking-wide"
          >
            Product
          </motion.p>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-4 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-tight leading-tight"
          >
            Passwordless identity built for{" "}
            <span className="text-[rgb(var(--color-primary))]">modern enterprises</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-xl text-gray-600 max-w-xl leading-relaxed"
          >
            Eliminate phishing, reduce friction, and secure every user and
            device with passwordless, zero-trust authentication.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-6 sm:mt-8"
          >
            <Link
              href="/get-demo"
              className="inline-flex rounded-md bg-[rgb(var(--color-primary))] px-6 sm:px-8 py-3 sm:py-3.5 text-sm font-medium text-white hover:bg-[rgb(var(--color-primary-dark))] transition-all hover:shadow-lg"
            >
              Get a demo
            </Link>
          </motion.div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative"
        >
          <div className="min-h-64 sm:min-h-80 lg:min-h-96 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-400 relative overflow-hidden shadow-xl">
            {/* Animated grid background */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0 bg-gradient-to-br from-[rgb(var(--color-primary))]/20 to-transparent"></div>
            </div>
            
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1],
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative z-10 text-center"
            >
              <div className="text-4xl sm:text-5xl mb-4"></div>
              <p className="text-sm sm:text-base font-medium">Product Architecture</p>
            </motion.div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-2 sm:p-3 text-xs sm:text-sm font-medium text-[rgb(var(--color-primary))]"
            >
              Zero Trust
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
              className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-2 sm:p-3 text-xs sm:text-sm font-medium text-[rgb(var(--color-primary))]"
            >
              Passwordless
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}