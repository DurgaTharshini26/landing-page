"use client";

import Card from "@/components/common/Card";
import { motion } from "framer-motion";
import { UserCircle, ShieldCheck, Scale, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: UserCircle,
    title: "Request access",
    description: "User attempts to access an application without entering a password."
  },
  {
    icon: ShieldCheck,
    title: "Verify identity",
    description: "Cryptographic identity and device trust are validated in real time."
  },
  {
    icon: Scale,
    title: "Evaluate policies",
    description: "Access policies are checked based on risk, role, and context."
  },
  {
    icon: CheckCircle,
    title: "Grant access",
    description: "Secure access is granted and continuously monitored."
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 }
};

export default function HowItWorks() {
  return (
    <section className="bg-gradient-to-b from-blue-100/40 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-28">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">How it works</h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl">
            A simple, secure flow that removes passwords and continuously verifies identity.
          </p>
        </motion.div>

        {/* FLOW GRID */}
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {steps.map((step, index) => (
            <motion.div key={step.title} variants={item} className="relative">
              <Card
                icon={step.icon}
                title={step.title}
                description={step.description}
                className="h-full"
              >
                {/* Step number badge */}
                <div className="absolute -top-3 -right-3 w-10 h-10 sm:w-12 sm:h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg sm:text-xl shadow-lg">
                  {index + 1}
                </div>
              </Card>

              {/* Arrow for desktop */}
              {index < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.2 }}
                  className="hidden lg:block absolute top-1/2 -right-6 transform -translate-y-1/2 text-primary text-2xl z-10"
                >
                  →
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}