"use client"

import { useLanguage } from "@/contexts/language-context"
import { Button } from "@/components/ui/button"

export interface AvailableLanguage {
  code: string
  label: string
}

export interface LanguageSwitcherProps {
  availableLanguages?: AvailableLanguage[]
  onLanguageChange?: (lang: string) => void
  className?: string
}

const defaultLanguages: AvailableLanguage[] = [
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
]

export function LanguageSwitcher({
  availableLanguages = defaultLanguages,
  onLanguageChange,
  className,
}: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage()

  const handleLanguageChange = (lang: string) => {
    if (onLanguageChange) {
      onLanguageChange(lang)
    } else {
      setLanguage(lang as "en" | "es")
    }
  }

  return (
    <div className={`flex gap-2 ${className || ""}`}>
      {availableLanguages.map((lang) => (
        <Button
          key={lang.code}
          variant={language === lang.code ? "default" : "outline"}
          size="sm"
          onClick={() => handleLanguageChange(lang.code)}
          className="text-xs"
        >
          {lang.label}
        </Button>
      ))}
    </div>
  )
}
