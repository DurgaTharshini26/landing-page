"use client";

import { motion } from "framer-motion";

export default function WhatWeDo() {
  return (
    <section className="bg-gray-50">
      <div className="max-w-4xl mx-auto text-center py-16 sm:py-20 lg:py-24 px-4 sm:px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-3xl lg:text-4xl font-semibold"
        >
          What NTANGLENET does
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-6 text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed"
        >
          NTANGLENET replaces passwords with cryptographic, device-bound
          identity, protecting access across your workforce, customers,
          and partners.
        </motion.p>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-4 text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed"
        >
          Built on zero-trust principles, only verified users on trusted
          devices can access critical systems — without shared secrets.
        </motion.p>

        {/* Visual badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-10 sm:mt-12 flex flex-wrap justify-center gap-3 sm:gap-4"
        >
          {["Zero Trust", "Phishing-Resistant", "Device-Bound", "Cryptographic"].map((badge, index) => (
            <motion.div
              key={badge}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              className="px-4 sm:px-6 py-2 sm:py-3 bg-white border-2 border-[rgb(var(--color-primary))] text-[rgb(var(--color-primary))] rounded-full text-xs sm:text-sm font-semibold shadow-sm"
            >
              {badge}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}