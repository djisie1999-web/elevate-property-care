"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    number: "01",
    title: "End of Tenancy Cleaning",
    description:
      "Comprehensive deep cleaning that meets the highest letting agent standards. Every surface, appliance, and fixture restored to move-in condition — protecting deposits and maintaining property value.",
    features: [
      "Full kitchen deep clean including oven & appliances",
      "Bathroom descaling & sanitisation",
      "Carpet & upholstery treatment",
      "Window cleaning (interior)",
      "Skirting boards, doors & light fixtures",
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Pre-Sale Property Preparation",
    description:
      "First impressions sell properties. We prepare your home for viewings with meticulous cleaning, styling support, and presentation that helps achieve the best possible sale price.",
    features: [
      "Deep clean of all living areas",
      "Kitchen & bathroom showcase preparation",
      "Window & glass cleaning for natural light",
      "Garden & entrance tidying",
      "Staging-ready finish throughout",
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Post-Build & Renovation Cleaning",
    description:
      "New builds and renovations leave dust, debris, and residue everywhere. We handle the heavy-duty clean so your project is handed over in pristine, client-ready condition.",
    features: [
      "Construction dust & debris removal",
      "Paint splatter & adhesive removal",
      "Window & frame cleaning",
      "Hard floor polishing & treatment",
      "Full sanitisation of all surfaces",
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.59-3.23a.25.25 0 00-.36.22v6.45c0 .1.05.18.14.22l5.59 3.23a.25.25 0 00.36-.22v-6.45a.25.25 0 00-.14-.22zM20.17 9.93l-5.59-3.23a.25.25 0 00-.36.22v6.45c0 .1.05.18.14.22l5.59 3.23a.25.25 0 00.36-.22V10.15a.25.25 0 00-.14-.22zM12.58 2.4l-5.59 3.23a.25.25 0 000 .44l5.59 3.23a.25.25 0 00.24 0l5.59-3.23a.25.25 0 000-.44L12.82 2.4a.25.25 0 00-.24 0z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Regular Property Maintenance",
    description:
      "Ongoing cleaning packages for landlords and property managers who want their portfolio consistently maintained to the highest standard, ready for inspection at any time.",
    features: [
      "Scheduled weekly or fortnightly visits",
      "Communal area maintenance",
      "Between-tenancy touch-ups",
      "Seasonal deep clean packages",
      "Dedicated property account manager",
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
  },
];

function ServiceCard({ service, index }: { service: (typeof services)[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-white border border-navy-100 p-8 md:p-10 hover:border-gold-400 transition-all duration-500 hover:shadow-lg"
    >
      {/* Number */}
      <span className="absolute top-6 right-6 text-5xl font-serif text-navy-100 group-hover:text-gold-200 transition-colors duration-500">
        {service.number}
      </span>

      {/* Icon */}
      <div className="text-gold-500 mb-6">{service.icon}</div>

      {/* Title */}
      <h3 className="text-xl md:text-2xl font-serif text-navy-800 mb-4">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-navy-600 leading-relaxed mb-6">{service.description}</p>

      {/* Features */}
      <ul className="space-y-2">
        {service.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-navy-600">
            <span className="text-gold-500 mt-1 flex-shrink-0">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </span>
            {feature}
          </li>
        ))}
      </ul>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="services" className="py-24 md:py-32 bg-navy-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div ref={ref} className="text-center mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-gold-500 text-sm font-medium tracking-[0.3em] uppercase mb-4"
          >
            What We Do
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-serif text-navy-800"
          >
            Our Services
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 60 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-0.5 bg-gold-500 mx-auto mt-6"
          />
        </div>

        {/* Service cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <ServiceCard key={service.number} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
