"use client";

import GradientSection from "@/components/common/Gradient";
import Card from "@/components/common/Card";
import { motion } from "framer-motion";

const securityFeatures = [
  {
    title: "Phishing-resistant MFA",
    description: "Eliminate passwords with cryptographic authentication that cannot be phished or reused."
  },
  {
    title: "Continuous verification",
    description: "Every request is verified in real time based on device posture, location, and behavior."
  },
  {
    title: "Instant revocation",
    description: "Immediately revoke access when risk changes — no sessions, tokens, or credentials to manage."
  },
  {
    title: "Policy-based access",
    description: "Define granular access policies based on role, device trust, and security posture."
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

export default function Security() {
  return (
    <GradientSection>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">Security & privacy</h2>
          <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl">
            Identity-first security designed to protect modern workforces
            without compromising user experience.
          </p>
        </motion.div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10">

          {/* LEFT – SMALL CARDS (2x2 grid on mobile/tablet, stays on left on desktop) */}
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10"
          >
            {securityFeatures.map((feature) => (
              <motion.div key={feature.title} variants={item}>
                <Card
                  title={feature.title}
                  description={feature.description}
                  className="h-full"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* RIGHT – BIG CARD */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-7"
          >
            <Card
              title="Security built at the identity layer"
              description="Our platform replaces shared secrets with strong, device-bound cryptographic identity. Access is continuously evaluated using contextual signals — ensuring only trusted users on trusted devices can reach sensitive systems."
              className="min-h-[400px] sm:min-h-[500px] flex flex-col justify-center p-8 sm:p-10 lg:p-12"
            >
              {/* Additional visual element */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4"
              >
                {["SOC 2", "ISO 27001", "GDPR", "HIPAA", "PCI DSS", "FedRAMP"].map((compliance, index) => (
                  <motion.div
                    key={compliance}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
                    className="px-3 py-2 bg-[rgb(var(--color-primary))]/10 border border-[rgb(var(--color-primary))]/20 rounded-lg text-center text-xs sm:text-sm font-medium text-[rgb(var(--color-primary))]"
                  >
                    {compliance}
                  </motion.div>
                ))}
              </motion.div>
            </Card>
          </motion.div>

        </div>
      </div>
    </GradientSection>
  );
}