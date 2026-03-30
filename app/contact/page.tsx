"use client";

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { PremiumHeader } from "@/components/premium-header"
import { PremiumFooter } from "@/components/premium-footer"
import { ContactCard } from "@/components/booking/contact-card"
import { useLanguage } from "@/contexts/language-context"
import { tours } from "@/lib/tours-data"
import { campingExperiences } from "@/lib/camping-data"
import { siteConfig, getWhatsAppUrl } from "@/lib/config"

export default function ContactPage() {
  const { t, language } = useLanguage()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    tourInterest: "",
    message: "",
  })

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const message = `
🌟 *New Contact Form Submission* 🌟

👤 *Name:* ${formData.firstName} ${formData.lastName}
📧 *Email:* ${formData.email}
📱 *Phone:* ${formData.phone}
🎯 *Tour Interest:* ${formData.tourInterest}

💬 *Message:*
${formData.message}

---
Sent from ${siteConfig.name} website
    `.trim()

    window.open(getWhatsAppUrl(message), "_blank")
  }

  return (
    <main className="min-h-screen">
      <PremiumHeader />

      <section className="py-24 mt-20">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t("home")}
              </Button>
            </Link>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-800">
              {t("contactUs")}
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {t("getInTouch")}
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                {language === "en"
                  ? "Ready to start your adventure? Contact us today and let us help you plan the perfect experience."
                  : "¿Listo para comenzar tu aventura? Contáctanos hoy y permítenos ayudarte a planificar la experiencia perfecta."}
              </p>

              <ContactCard className="max-w-md" />
            </div>

            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>{t("sendUsMessage")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t("firstName")}
                        </label>
                        <Input
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder={
                            language === "en" ? "Your first name" : "Tu nombre"
                          }
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          {t("lastName")}
                        </label>
                        <Input
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder={
                            language === "en" ? "Your last name" : "Tu apellido"
                          }
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("email")}
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("phone")}
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder={
                          language === "en"
                            ? "Your phone number"
                            : "Tu número de teléfono"
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("tourInterest")}
                      </label>
                      <select
                        name="tourInterest"
                        value={formData.tourInterest}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">{t("selectTour")}</option>
                        <optgroup label={t("tours")}>
                          {tours.map((tour) => (
                            <option key={tour.id} value={tour.id}>
                              {tour.title[language]}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label={t("camping")}>
                          {campingExperiences.map((experience) => (
                            <option key={experience.id} value={experience.id}>
                              {experience.title[language]}
                            </option>
                          ))}
                        </optgroup>
                        <option value="custom">
                          {language === "en"
                            ? "Custom Tour/Camping"
                            : "Tour/Acampada Personalizada"}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {t("message")}
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder={
                          language === "en"
                            ? "Tell us about your travel plans, group size, preferred dates, or any special requirements..."
                            : "Cuéntanos sobre tus planes de viaje, tamaño del grupo, fechas preferidas, o cualquier requisito especial..."
                        }
                        rows={5}
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary-dark"
                    >
                      {t("sendMessage")}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <PremiumFooter />
    </main>
  )
}
