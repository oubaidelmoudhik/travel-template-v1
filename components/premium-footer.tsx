"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Star, Award } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import Image from "next/image";
import { siteConfig, getPhoneLink, getFormattedPhone } from "@/lib/config";

export function PremiumFooter() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/pattern.svg')] bg-repeat"></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div
              className="flex items-center space-x-3 mb-6"
              style={{ maxWidth: "50%" }}
            >
              <div className="relative">
                <Image
                  src="/logo.png"
                  alt={`${siteConfig.name} Logo`}
                  width={48}
                  height={48}
                  style={{ width: "100%" }}
                  className="group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
            <p className="text-gray-300 mb-6 text-lg leading-relaxed max-w-md">
              {t("aboutDesc")}
            </p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
                <Star className="h-4 w-4 text-primary-light" />
                <span className="text-primary-light/80 text-sm font-medium">
                  5-Star Rated
                </span>
              </div>
              <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
                <Award className="h-4 w-4 text-primary-light" />
                <span className="text-primary-light/80 text-sm font-medium">
                  Award Winning
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-display font-bold mb-6 text-primary-light">
              Quick Links
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/"
                  className="text-gray-300 hover:text-primary-light transition-all duration-300 flex items-center gap-2 group"
                >
                  <span className="w-0 h-0.5 bg-primary-light group-hover:w-4 transition-all duration-300"></span>
                  {t("home")}
                </Link>
              </li>
              <li>
                <Link
                  href="/tours"
                  className="text-gray-300 hover:text-primary-light transition-all duration-300 flex items-center gap-2 group"
                >
                  <span className="w-0 h-0.5 bg-primary-light group-hover:w-4 transition-all duration-300"></span>
                  {t("tours")}
                </Link>
              </li>
              <li>
                <Link
                  href="/camping"
                  className="text-gray-300 hover:text-primary-light transition-all duration-300 flex items-center gap-2 group"
                >
                  <span className="w-0 h-0.5 bg-primary-light group-hover:w-4 transition-all duration-300"></span>
                  {t("camping")}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-primary-light transition-all duration-300 flex items-center gap-2 group"
                >
                  <span className="w-0 h-0.5 bg-primary-light group-hover:w-4 transition-all duration-300"></span>
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-primary-light transition-all duration-300 flex items-center gap-2 group"
                >
                  <span className="w-0 h-0.5 bg-primary-light group-hover:w-4 transition-all duration-300"></span>
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-display font-bold mb-6 text-primary-light">
              {t("contactUs")}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 group">
                <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Phone className="h-4 w-4 text-primary-light" />
                </div>
                <a
                  href={getPhoneLink()}
                  className="text-gray-300 hover:text-primary-light transition-colors font-medium"
                >
                  {getFormattedPhone()}
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Mail className="h-4 w-4 text-primary-light" />
                </div>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-gray-300 hover:text-primary-light transition-colors font-medium"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <MapPin className="h-4 w-4 text-primary-light" />
                </div>
                <span className="text-gray-300 font-medium">Contact for location</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Clock className="h-4 w-4 text-primary-light" />
                </div>
                <span className="text-gray-300 font-medium">
                  {t("available247")}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center lg:text-left">
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <p className="text-gray-400 text-center lg:text-right">
              {siteConfig.builder.credit}{" "}
              <a
                href={siteConfig.builder.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-light hover:text-primary transition-colors font-semibold"
              >
                {siteConfig.builder.name}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
