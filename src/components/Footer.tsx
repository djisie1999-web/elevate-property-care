"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Image
              src="/logo.jpg"
              alt="Elevate Property Care"
              width={140}
              height={45}
              className="h-10 w-auto mb-4 brightness-110"
            />
            <p className="text-navy-300 text-sm leading-relaxed">
              Premium property cleaning and presentation services for St Albans
              and surrounding areas. Setting the standard for property care
              across Hertfordshire.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-400 mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-navy-300">
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  End of Tenancy Cleaning
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  Pre-Sale Preparation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  Post-Build Cleaning
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  Regular Maintenance
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-400 mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-navy-300">
              <li>
                <a
                  href="mailto:elevatepropertycareuk@gmail.com"
                  className="hover:text-gold-400 transition-colors"
                >
                  elevatepropertycareuk@gmail.com
                </a>
              </li>
              <li>St Albans, Hertfordshire</li>
              <li className="text-navy-400 text-xs pt-2">
                Serving St Albans, Harpenden, Hatfield,
                <br />
                Welwyn Garden City & surrounding areas
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-navy-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-navy-500">
            &copy; {new Date().getFullYear()} Elevate Property Care. All rights reserved.
          </p>
          <p className="text-xs text-navy-600">
            Website by{" "}
            <a
              href="https://the-ai-practice.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-500 hover:text-gold-400 transition-colors"
            >
              The AI Practice
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
