"use client";

import { motion } from "framer-motion";
import Card from "@/components/common/Card";
import { Shield, Zap, Users, FlaskConical } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Security First",
    description: "We build products that eliminate threats at the identity layer—not just detect them."
  },
  {
    icon: Zap,
    title: "Speed & Simplicity",
    description: "Security shouldn't slow anyone down. Our solutions are fast, intuitive, and invisible."
  },
  {
    icon: Users,
    title: "Customer Obsession",
    description: "We listen, iterate, and build what enterprises actually need—not what sounds cool."
  },
  {
    icon: FlaskConical,
    title: "Innovation",
    description: "We push boundaries with cutting-edge cryptography and zero-trust architecture."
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
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function WhoWeAre() {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-28">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
            Who We Are
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're a team of security engineers, cryptographers, and product designers 
            building the next generation of identity security.
          </p>
        </motion.div>

        {/* Values Grid */}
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

        {/* Join Us CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 sm:mt-20"
        >
          <div className="bg-gradient-to-r from-primary to-primary-dark text-white rounded-2xl p-8 sm:p-12 lg:p-16 text-center">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              Join Our Mission
            </h3>
            <p className="text-base sm:text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              We're always looking for talented people who want to help build 
              the future of identity security.
            </p>
            <a
              href="mailto:careers@ntanglenet.com"
              className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all hover:shadow-lg"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>
          </div>
          </section>
  );
}