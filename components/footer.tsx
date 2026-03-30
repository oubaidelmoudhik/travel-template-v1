"use client";

import Link from "next/link";
import { Phone, Mail, Instagram, MapPin, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { siteConfig, getPhoneLink, getFormattedPhone } from "@/lib/config";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-primary-light mb-4">
              {siteConfig.name}
            </h3>
            <p className="text-gray-300 mb-4">{t("aboutDesc")}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-300 hover:text-primary-light transition-colors"
                >
                  {t("home")}
                </Link>
              </li>
              <li>
                <Link
                  href="/tours"
                  className="text-gray-300 hover:text-primary-light transition-colors"
                >
                  {t("tours")}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-primary-light transition-colors"
                >
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-primary-light transition-colors"
                >
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t("contactUs")}</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary-light" />
                <a
                  href={getPhoneLink()}
                  className="text-gray-300 hover:text-primary-light transition-colors"
                >
                  {getFormattedPhone()}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary-light" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-gray-300 hover:text-primary-light transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-primary-light" />
                <span className="text-gray-300">Contact for location</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-primary-light" />
                <span className="text-gray-300">{t("available247")}</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-primary-light transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-gray-400 mt-2">
            {siteConfig.builder.credit}{" "}
            <a
              href={siteConfig.builder.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-light hover:text-primary transition-colors"
            >
              {siteConfig.builder.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
