"use client";

import { motion } from "framer-motion";
import Card from "@/components/common/Card";
import { KeyRound, Shield, Zap, Eye, Globe, Ban } from "lucide-react";

const benefits = [
  {
    title: "No passwords to remember",
    description: "Users never type a password again. Authentication happens automatically through device trust.",
    icon: KeyRound
  },
  {
    title: "Phishing impossible",
    description: "No shared secrets means nothing to steal. Attackers can't phish what doesn't exist.",
    icon: Shield
  },
  {
    title: "Zero friction",
    description: "Access is instant and seamless. Users don't even know they're being authenticated.",
    icon: Zap
  },
  {
    title: "Complete visibility",
    description: "Every access request is logged with device context, user identity, and policy decision.",
    icon: Eye
  },
  {
    title: "Works everywhere",
    description: "Web apps, cloud infrastructure, VPNs, and internal tools—all protected with one platform.",
    icon: Globe
  },
  {
    title: "Instant revocation",
    description: "Remove access immediately when a device is lost or compromised. No waiting for password changes.",
    icon: Ban
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1 }
};

export default function Benefits() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-28">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
            Why This Matters
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Real benefits for security teams, IT admins, and end users
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {benefits.map((benefit) => (
            <motion.div key={benefit.title} variants={item}>
              <Card
                icon={benefit.icon}
                title={benefit.title}
                description={benefit.description}
                className="h-full"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}