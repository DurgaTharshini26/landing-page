"use client";

import { motion } from "framer-motion";
import Card from "@/components/common/Card";
import { Target, Zap, Microscope, HandshakeIcon } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Security First",
    description: "We build products that eliminate threats at the identity layer, not just detect them."
  },
  {
    icon: Zap,
    title: "User Experience",
    description: "Security shouldn't be friction. We make authentication faster and more intuitive."
  },
  {
    icon: Microscope,
    title: "Innovation",
    description: "We push boundaries with cutting-edge cryptography and zero-trust architecture."
  },
  {
    icon: HandshakeIcon,
    title: "Trust & Transparency",
    description: "Our customers trust us with their most sensitive systems. We take that seriously."
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Mission() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-28">
        
        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-16 sm:mb-20"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">
            Our Mission
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed">
            To eliminate passwords and secure every digital interaction with 
            cryptographic identity that's invisible to users but impenetrable to attackers.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xl sm:text-2xl lg:text-3xl font-semibold text-center mb-10 sm:mb-12"
          >
            Our Core Values
          </motion.h3>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          >
            {values.map((value) => (
              <motion.div key={value.title} variants={item}>
                <Card
                  icon={value.icon}
                  title={value.title}
                  description={value.description}
                  className="h-full"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}