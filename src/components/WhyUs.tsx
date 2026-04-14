"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const reasons = [
  {
    stat: "100%",
    label: "Deposit Return Rate",
    description: "Our end of tenancy cleans consistently meet letting agent inspection standards.",
  },
  {
    stat: "24hr",
    label: "Turnaround Available",
    description: "Urgent property turnaround when you need it most — we work to your timeline.",
  },
  {
    stat: "5\u2605",
    label: "Client Satisfaction",
    description: "Trusted by landlords and agents across Hertfordshire for reliable, quality results.",
  },
  {
    stat: "Fully",
    label: "Insured & Vetted",
    description: "Full public liability insurance. DBS-checked, professional team you can trust with your property.",
  },
];

const values = [
  {
    title: "Presentation Matters",
    description:
      "We understand that a property's condition directly impacts its value — whether you're letting, selling, or handing over. Every detail counts.",
  },
  {
    title: "Reliability You Can Count On",
    description:
      "We turn up when we say we will, complete every job to the agreed standard, and communicate clearly throughout. No chasing, no excuses.",
  },
  {
    title: "Built for Property Professionals",
    description:
      "We work with landlords, agents, and developers who need consistent quality across multiple properties. We understand the industry and its pace.",
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const statsInView = useInView(statsRef, { once: true, margin: "-50px" });

  return (
    <section id="why-us" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Stats bar */}
        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20 md:mb-28">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.label}
              initial={{ opacity: 0, y: 40 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-serif text-gold-500 mb-2">
                {reason.stat}
              </div>
              <div className="text-sm font-semibold text-navy-800 uppercase tracking-wider mb-2">
                {reason.label}
              </div>
              <p className="text-sm text-navy-500 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Why choose us */}
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: heading + gold block */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-gold-500 text-sm font-medium tracking-[0.3em] uppercase mb-4"
            >
              Why Elevate
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-serif text-navy-800 mb-6"
            >
              The Standard Your
              <br />
              Property Deserves
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: 60 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-0.5 bg-gold-500 mb-8"
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-navy-600 leading-relaxed text-lg"
            >
              Elevate Property Care was founded on a simple principle: property
              presentation should never be an afterthought. Based in St Albans, we
              serve landlords, estate agents, developers, and homeowners across
              Hertfordshire with cleaning and preparation services that genuinely
              make a difference to how a property is perceived — and valued.
            </motion.p>
          </div>

          {/* Right: value cards */}
          <div className="space-y-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className="group p-6 border-l-2 border-navy-100 hover:border-gold-500 transition-colors duration-300"
              >
                <h3 className="text-lg font-serif text-navy-800 mb-2 group-hover:text-gold-600 transition-colors">
                  {value.title}
                </h3>
                <p className="text-navy-500 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
