"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Get in Touch",
    description:
      "Tell us about your property and what you need. We'll discuss the scope, timeline, and provide a clear, no-obligation quote.",
  },
  {
    number: "02",
    title: "We Assess & Plan",
    description:
      "For larger jobs, we visit the property to assess exactly what's needed. Every job gets a tailored cleaning plan — nothing generic.",
  },
  {
    number: "03",
    title: "We Deliver",
    description:
      "Our professional team arrives on time, fully equipped, and works methodically through every room. No corners cut, no shortcuts.",
  },
  {
    number: "04",
    title: "Final Walkthrough",
    description:
      "We do a complete quality check before we leave. You get a property that's clean, presentable, and ready for its next chapter.",
  },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="process" className="py-24 md:py-32 bg-navy-800 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div ref={ref} className="text-center mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-gold-400 text-sm font-medium tracking-[0.3em] uppercase mb-4"
          >
            How It Works
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif"
          >
            Simple, Professional Process
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 60 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-0.5 bg-gold-500 mx-auto mt-6"
          />
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="relative"
            >
              {/* Connector line (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-navy-600 z-0" />
              )}

              <div className="relative z-10">
                <div className="text-5xl font-serif text-gold-500/30 mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-serif mb-3">{step.title}</h3>
                <p className="text-navy-300 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
