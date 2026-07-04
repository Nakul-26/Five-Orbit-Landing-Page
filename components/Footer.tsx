"use client";

import { BRAND_NAME, NAV_LINKS, SOCIALS } from "@/lib/constants";
import Icon from "./Icon";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-background py-12 md:py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-2">
            <span className="font-heading text-2xl font-bold tracking-tight text-white mb-4 block">
              Five<span className="gradient-text">Orbit</span>
            </span>
            <p className="text-text-muted text-sm leading-relaxed max-w-sm font-body mb-6">
              Building custom web applications, ERP systems, AI integrations, and automation tools engineered to scale.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={SOCIALS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-card/40 border border-white/5 flex items-center justify-center text-text-muted hover:text-white hover:border-primary/30 transition-all"
                aria-label="LinkedIn"
              >
                <Icon name="Linkedin" className="w-4 h-4" />
              </a>
              <a
                href={SOCIALS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-card/40 border border-white/5 flex items-center justify-center text-text-muted hover:text-white hover:border-primary/30 transition-all"
                aria-label="GitHub"
              >
                <Icon name="Github" className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${SOCIALS.email}`}
                className="w-9 h-9 rounded-lg bg-card/40 border border-white/5 flex items-center justify-center text-text-muted hover:text-white hover:border-primary/30 transition-all"
                aria-label="Email"
              >
                <Icon name="Mail" className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider font-heading mb-4">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-muted hover:text-white text-sm transition-colors font-body"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider font-heading mb-4">
              Contact
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href={`mailto:${SOCIALS.email}`}
                  className="text-text-muted hover:text-white text-sm transition-colors font-body flex items-center gap-2"
                >
                  <Icon name="Mail" className="w-4 h-4 text-primary" />
                  {SOCIALS.email}
                </a>
              </li>
              <li className="text-text-muted text-sm font-body flex items-center gap-2">
                <Icon name="Globe" className="w-4 h-4 text-primary" />
                Bengaluru, India
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted font-body">
            &copy; {currentYear} {BRAND_NAME}. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-text-muted font-body">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
