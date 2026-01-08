"use client";

import Button from "@/components/common/Button";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24 grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xs sm:text-sm font-medium text-[rgb(var(--color-primary))] mb-4 uppercase tracking-wide"
          >
            Passwordless Identity
          </motion.p>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-semibold text-[rgb(var(--color-text-primary))] leading-tight"
          >
            Secure access without passwords.
            <br />
            <span className="text-[rgb(var(--color-primary))]">Built for modern enterprises.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-xl text-[rgb(var(--color-text-secondary))] leading-relaxed"
          >
            NTANGLENET eliminates passwords using phishing-resistant
            authentication that improves security and user experience.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-6 sm:mt-8"
          >
            <Link href="/get-demo">
              <Button>Get Demo</Button>
            </Link>
    
          </motion.div>
        </motion.div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative"
        >
          <div className="bg-gradient-to-br from-[rgb(var(--color-primary))] to-[rgb(var(--color-primary-dark))] rounded-2xl h-64 sm:h-80 lg:h-96 flex items-center justify-center shadow-2xl">
            <motion.div
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-white/90 text-sm sm:text-base font-medium"
            >
              Secure Identity Platform
            </motion.div>
          </div>

          {/* Floating elements */}
          {/*<motion.div
            animate={{ 
              y: [0, 15, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -top-4 -right-4 bg-white rounded-lg shadow-lg p-3 sm:p-4"
          >
            <div className="text-2xl sm:text-3xl"></div>
          </motion.div>

          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, -5, 0]
            }}
            transition={{ 
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-lg p-3 sm:p-4"
          >
            <div className="text-2xl sm:text-3xl"> </div>
          </motion.div>*/}
        </motion.div>

      </div>
    </section>
  );
}