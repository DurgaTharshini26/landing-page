"use client";

import Card from "@/components/common/Card";
import { motion } from "framer-motion";
import { KeyRound, FolderKey, Zap, ShieldCheck, TrendingUp } from "lucide-react";

const smallFeatures = [
  {
    icon: KeyRound,
    title: "Passwordless login",
    description: "Eliminate passwords and reduce phishing risks using secure, device-based authentication."
  },
  {
    icon: FolderKey,
    title: "Centralized identity",
    description: "Manage user access, policies, and permissions from a single identity layer."
  },
  {
    icon: Zap,
    title: "Fast onboarding",
    description: "Provision users and grant access in minutes without compromising security."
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
    <section className="bg-gradient-to-b from-blue-50 via-white to-blue-100/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-28">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">Key features</h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl">
            Core capabilities designed to simplify identity, improve security,
            and scale with modern teams.
          </p>
        </motion.div>

        {/* SAME GRID AS WIREFRAME */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10">

          {/* LEFT COLUMN – 3 SMALL */}
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-4 grid gap-6 sm:gap-8 lg:gap-10"
          >
            {smallFeatures.map((feature) => (
              <motion.div key={feature.title} variants={item}>
                <Card
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* RIGHT COLUMN – BIG + WIDE */}
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-8 grid gap-6 sm:gap-8 lg:gap-10"
          >
            <motion.div variants={item}>
              <Card
                icon={ShieldCheck}
                title="Enterprise-ready security"
                description="Built to support compliance, auditability, and large-scale identity operations across environments."
                className="min-h-[200px] sm:min-h-[280px] flex flex-col justify-center"
              />
            </motion.div>

            <motion.div variants={item}>
              <Card
                icon={TrendingUp}
                title="Built for growth"
                description="Designed to support startups today and scale seamlessly as your organization grows."
                className="min-h-[160px] sm:min-h-[200px] flex flex-col justify-center"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}