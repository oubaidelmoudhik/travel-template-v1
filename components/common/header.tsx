"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "./language-switcher"
import { useLanguage } from "@/contexts/language-context"
import { siteConfig, getWhatsAppUrl } from "@/lib/config"

export interface NavigationLink {
  href: string
  labelKey: "home" | "tours" | "camping" | "about" | "contact"
}

export interface HeaderProps {
  logoPath?: string
  logoAlt?: string
  navigationLinks?: NavigationLink[]
  showContactInfo?: boolean
  showLanguageSwitcher?: boolean
  showBookButton?: boolean
  transparent?: boolean
  className?: string
}

export function Header({
  logoPath = "/logo.png",
  logoAlt,
  navigationLinks,
  showContactInfo: _showContactInfo = true,
  showLanguageSwitcher = true,
  showBookButton = true,
  transparent = false,
  className,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { t } = useLanguage()

  const defaultLinks: NavigationLink[] = [
    { href: "/", labelKey: "home" },
    { href: "/tours", labelKey: "tours" },
    { href: "/camping", labelKey: "camping" },
    { href: "/about", labelKey: "about" },
    { href: "/contact", labelKey: "contact" },
  ]
  const links = navigationLinks || defaultLinks

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleBookNow = () => {
    window.open(getWhatsAppUrl(), "_blank")
  }

  const shouldBeTransparent = transparent && !isScrolled

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        shouldBeTransparent
          ? "bg-transparent"
          : "bg-white/95 backdrop-blur-md shadow-xl border-b border-white/20"
      } ${className || ""}`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            href="/"
            className="flex items-center space-x-2 md:space-x-3 group"
            style={{ maxWidth: "10%" }}
          >
            <div className="relative">
              <Image
                src={logoPath}
                alt={logoAlt || siteConfig.name}
                width={40}
                height={40}
                style={{ width: "100%" }}
                className="group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-medium transition-all duration-300 relative group text-sm xl:text-base ${
                  shouldBeTransparent
                    ? "text-white hover:text-primary-light"
                    : "text-gray-700 hover:text-primary"
                }`}
              >
                {t(link.labelKey)}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-primary-dark group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3 xl:space-x-4">
            {showLanguageSwitcher && (
              <div className="flex items-center gap-2">
                <Globe className="h-3 w-3 xl:h-4 xl:w-4 text-primary" />
                <LanguageSwitcher />
              </div>
            )}
            {showBookButton && (
              <Button
                onClick={handleBookNow}
                className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white px-4 xl:px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm xl:text-base"
              >
                {t("bookNow")}
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-full bg-white/10 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X
                className={`h-5 w-5 md:h-6 md:w-6 ${
                  shouldBeTransparent ? "text-white" : "text-gray-700"
                }`}
              />
            ) : (
              <Menu
                className={`h-5 w-5 md:h-6 md:w-6 ${
                  shouldBeTransparent ? "text-white" : "text-gray-700"
                }`}
              />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-t border-white/20 shadow-xl">
            <nav className="flex flex-col p-4 md:p-6 space-y-3 md:space-y-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-700 hover:text-primary transition-colors font-medium text-base md:text-lg py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(link.labelKey)}
                </Link>
              ))}
              <div className="flex items-center justify-between pt-3 md:pt-4 border-t border-gray-200">
                {showLanguageSwitcher && (
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-primary" />
                    <LanguageSwitcher />
                  </div>
                )}
              </div>
              {showBookButton && (
                <Button
                  onClick={handleBookNow}
                  className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white w-full py-2 md:py-3 rounded-full font-semibold text-sm md:text-base"
                >
                  {t("bookNow")}
                </Button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
