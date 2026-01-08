"use client";

import { motion } from "framer-motion";
import Card from "@/components/common/Card";
import { UserCircle, Smartphone, Scale, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "1",
    title: "User requests access",
    description: "Employee or customer attempts to access an application or resource.",
    icon: UserCircle
  },
  {
    number: "2",
    title: "Device identity verified",
    description: "NTANGLENT validates the device's cryptographic identity and security posture.",
    icon: Smartphone
  },
  {
    number: "3",
    title: "Policy evaluation",
    description: "Access policies are checked in real-time based on user role, device trust, and context.",
    icon: Scale
  },
  {
    number: "4",
    title: "Secure access granted",
    description: "User gains seamless access without entering a password. All activity is logged.",
    icon: CheckCircle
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

export default function StepsFlow() {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-28">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
            The Authentication Flow
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            See how NTANGLENT secures access in real-time without passwords or shared secrets
          </p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {steps.map((step, index) => (
            <motion.div 
              key={step.number} 
              variants={item}
              className="relative"
            >
              <Card
                icon={step.icon}
                title={step.title}
                description={step.description}
                className="h-full"
              >
                {/* Step Number Badge */}
                <div className="absolute -top-4 -left-4 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-primary to-primary-dark text-white rounded-full flex items-center justify-center font-bold text-xl sm:text-2xl shadow-lg">
                  {step.number}
                </div>
              </Card>

              {/* Arrow (desktop only) */}
              {index < steps.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.15 }}
                  className="hidden lg:block absolute top-1/2 -right-7 transform -translate-y-1/2 text-primary text-3xl z-10"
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
