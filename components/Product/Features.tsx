"use client";

import GradientSection from "@/components/common/Gradient";
import Card from "@/components/common/Card";
import { motion } from "framer-motion";

const smallFeatures = [
  {
    title: "Passwordless authentication",
    description: "Eliminate passwords, OTPs, and push approvals with secure, phishing-resistant authentication."
  },
  {
    title: "Device-bound identity",
    description: "Access is tied to trusted devices, preventing credential reuse and unauthorized access."
  },
  {
    title: "Zero trust access",
    description: "Continuously verify users and devices before granting access to critical resources."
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

export default function Features() {
  return (
    <GradientSection>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-28 id=Features">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">Key features</h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl">
            A modern identity platform designed to remove passwords, reduce risk,
            and simplify access for teams and customers.
          </p>
        </motion.div>

        {/* MAIN GRID */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">

          {/* LEFT COLUMN – 3 SMALL CARDS */}
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-6 sm:gap-8 lg:gap-10"
          >
            {smallFeatures.map((feature) => (
              <motion.div key={feature.title} variants={item}>
                <Card
                  title={feature.title}
                  description={feature.description}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-6 sm:gap-8 lg:gap-10"
          >
            {/* BIG CARD */}
            <motion.div variants={item}>
              <Card
                title="Enterprise-grade identity platform"
                description="A unified identity layer that secures workforce and customer access without disrupting user experience."
                className="min-h-[250px] sm:min-h-[320px] flex flex-col justify-center"
              />
            </motion.div>

            {/* WIDE CARD */}
            <motion.div variants={item}>
              <Card
                title="Seamless integrations"
                description="Integrates easily with existing identity providers, applications, and security tools."
                className="min-h-[180px] sm:min-h-[240px] flex flex-col justify-center"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </GradientSection>
  );
}