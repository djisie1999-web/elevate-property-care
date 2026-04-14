"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const testimonials = [
  {
    quote:
      "Elevate transformed our rental property between tenants. The standard of clean was exceptional — our new tenants commented on how immaculate everything was. They've been our go-to for every turnaround since.",
    name: "Sarah Mitchell",
    role: "Landlord, St Albans",
  },
  {
    quote:
      "We recommend Elevate to all our vendors preparing for sale. The difference a professional property clean makes to viewings is remarkable. Properties present better, sell faster, and achieve stronger offers.",
    name: "James Harrington",
    role: "Senior Partner, Harrington & Co Estate Agents",
  },
  {
    quote:
      "After our loft conversion, the build team left a considerable amount of dust and debris. Elevate's post-build clean was thorough, efficient, and meant we could move back in same day. Outstanding service.",
    name: "Claire & David Thompson",
    role: "Homeowners, Harpenden",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-navy-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div ref={ref} className="text-center mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-gold-500 text-sm font-medium tracking-[0.3em] uppercase mb-4"
          >
            Client Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif text-navy-800"
          >
            Trusted by Property Professionals
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 60 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-0.5 bg-gold-500 mx-auto mt-6"
          />
        </div>

        {/* Testimonial cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="bg-white p-8 md:p-10 border border-navy-100 relative"
            >
              {/* Quote mark */}
              <div className="text-6xl font-serif text-gold-200 leading-none absolute top-4 right-6">
                &ldquo;
              </div>

              <p className="text-navy-600 leading-relaxed mb-8 relative z-10 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="border-t border-navy-100 pt-4">
                <div className="font-semibold text-navy-800">{t.name}</div>
                <div className="text-sm text-gold-600">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
