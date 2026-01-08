"use client";

import { motion } from "framer-motion";

export default function HowItWorksHero() {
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
            className="text-xs sm:text-sm font-semibold text-primary uppercase tracking-wide mb-4"
          >
            How It Works
          </motion.p>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-tight mb-6"
          >
            Passwordless authentication{" "}
            <span className="text-primary">in 4 simple steps</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed"
          >
            NTANGLENET replaces passwords with cryptographic device-bound identity. 
            No shared secrets, no phishing, no friction—just seamless, secure access.
          </motion.p>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative"
        >
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 sm:p-12 min-h-80 sm:min-h-96 flex items-center justify-center relative overflow-hidden">
            {/* Animated circles */}
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute w-64 h-64 bg-primary/20 rounded-full"
            />
            <motion.div
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
              className="absolute w-48 h-48 bg-primary/30 rounded-full"
            />
            
            {/* Center icon */}
            <div className="relative z-10 text-6xl sm:text-7xl">
    
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}