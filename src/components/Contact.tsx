"use client";

import { useRef, useState, FormEvent } from "react";
import { motion, useInView } from "framer-motion";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16">
          {/* Left: info */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-gold-500 text-sm font-medium tracking-[0.3em] uppercase mb-4"
            >
              Get in Touch
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-serif text-navy-800 mb-6"
            >
              Let&apos;s Discuss
              <br />
              Your Property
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
              className="text-navy-600 leading-relaxed text-lg mb-10"
            >
              Whether you&apos;re a landlord preparing for new tenants, an agent
              wanting properties to shine for viewings, or a developer completing
              a build — we&apos;re here to help. Get in touch for a free,
              no-obligation quote.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="space-y-6"
            >
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-navy-50 flex items-center justify-center text-gold-500 flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-navy-800 uppercase tracking-wider mb-1">
                    Email
                  </div>
                  <a
                    href="mailto:elevatepropertycareuk@gmail.com"
                    className="text-navy-600 hover:text-gold-500 transition-colors"
                  >
                    elevatepropertycareuk@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-navy-50 flex items-center justify-center text-gold-500 flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-semibold text-navy-800 uppercase tracking-wider mb-1">
                    Location
                  </div>
                  <p className="text-navy-600">
                    St Albans, Hertfordshire
                    <br />
                    <span className="text-sm text-navy-400">
                      Serving St Albans, Harpenden, Hatfield & surrounding areas
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {submitted ? (
              <div className="h-full flex items-center justify-center bg-navy-50 p-12 text-center">
                <div>
                  <div className="text-gold-500 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-serif text-navy-800 mb-2">
                    Thank You
                  </h3>
                  <p className="text-navy-600">
                    We&apos;ll be in touch within 24 hours to discuss your
                    property.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-navy-50 p-8 md:p-10 space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-navy-800 uppercase tracking-wider mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-white border border-navy-200 text-navy-800 focus:outline-none focus:border-gold-500 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy-800 uppercase tracking-wider mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 bg-white border border-navy-200 text-navy-800 focus:outline-none focus:border-gold-500 transition-colors"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy-800 uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 bg-white border border-navy-200 text-navy-800 focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="Your email address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy-800 uppercase tracking-wider mb-2">
                    Service Required
                  </label>
                  <select
                    required
                    className="w-full px-4 py-3 bg-white border border-navy-200 text-navy-800 focus:outline-none focus:border-gold-500 transition-colors"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    <option>End of Tenancy Cleaning</option>
                    <option>Pre-Sale Property Preparation</option>
                    <option>Post-Build Cleaning</option>
                    <option>Regular Property Maintenance</option>
                    <option>Other / Multiple Services</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-navy-800 uppercase tracking-wider mb-2">
                    Property Details
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 bg-white border border-navy-200 text-navy-800 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                    placeholder="Tell us about the property — size, location, any specific requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-navy-800 text-white font-semibold text-sm tracking-wider uppercase hover:bg-navy-700 transition-colors duration-300"
                >
                  Request a Free Quote
                </button>

                <p className="text-xs text-navy-400 text-center">
                  We typically respond within 24 hours. No obligation, no pressure.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
