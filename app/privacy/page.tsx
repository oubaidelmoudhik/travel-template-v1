import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Our privacy policy and how we handle your data",
}

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-muted-foreground mb-8">Last updated: February 1, 2025</p>

      <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
          <p className="text-muted-foreground mb-4">
            We collect information you provide directly to us, including:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              <strong>Contact Form Data:</strong> Name, email address, phone number, and message content when you submit an inquiry through our contact form.
            </li>
            <li>
              <strong>Booking Information:</strong> Tour preferences, travel dates, party size, and special requirements when you request a booking.
            </li>
            <li>
              <strong>Communication Data:</strong> Information contained in WhatsApp messages or email correspondence.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
          <p className="text-muted-foreground mb-4">
            We use the information we collect to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Respond to your inquiries and booking requests</li>
            <li>Process and manage tour reservations</li>
            <li>Send you updates and confirmations about your bookings</li>
            <li>Communicate with you about our services and special offers</li>
            <li>Improve our website and customer service</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">3. Information Sharing</h2>
          <p className="text-muted-foreground mb-4">
            We do not sell, trade, or rent your personal information. We may share your information with:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              <strong>WhatsApp:</strong> When you use our WhatsApp booking feature, messages are processed through Whatsbooks Inc. Please review WhatsApp's Privacy Policy.
            </li>
            <li>
              <strong>Email Service Providers:</strong> If you contact us via email, your information may be processed by our email service provider.
            </li>
            <li>
              <strong>Tour Operators:</strong> We may share relevant booking information with our local tour partners to facilitate your bookings.
            </li>
            <li>
              <strong>Legal Requirements:</strong> We may disclose information if required by law or to protect our rights.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">4. Cookies and Tracking</h2>
          <p className="text-muted-foreground mb-4">
            Our website may use cookies and similar technologies:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              <strong>Essential Cookies:</strong> Required for basic site functionality, including language preference and dark mode settings.
            </li>
            <li>
              <strong>Analytics:</strong> We may use analytics services to understand how visitors use our site. These services may collect anonymous usage data.
            </li>
            <li>
              <strong>Third-Party Services:</strong> Google Analytics and similar services have their own privacy policies.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">5. Data Retention</h2>
          <p className="text-muted-foreground mb-4">
            We retain your personal information only as long as necessary to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Fulfill the purposes outlined in this policy</li>
            <li>Comply with legal obligations</li>
            <li>Resolve disputes and enforce agreements</li>
          </ul>
          <p className="text-muted-foreground mt-4">
            Contact form submissions are typically retained for 12 months. Booking information may be retained longer for accounting and customer service purposes.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">6. Data Security</h2>
          <p className="text-muted-foreground">
            We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">7. Your Rights</h2>
          <p className="text-muted-foreground mb-4">
            Depending on your location, you may have certain rights regarding your personal information:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li><strong>Access:</strong> Request a copy of your personal data</li>
            <li><strong>Correction:</strong> Request correction of inaccurate data</li>
            <li><strong>Deletion:</strong> Request deletion of your data</li>
            <li><strong>Objection:</strong> Object to certain processing activities</li>
            <li><strong>Data Portability:</strong> Request your data in a portable format</li>
          </ul>
          <p className="text-muted-foreground mt-4">
            To exercise these rights, please contact us using the information provided below.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">8. Third-Party Links</h2>
          <p className="text-muted-foreground">
            Our website may contain links to third-party websites, including social media platforms, booking partners, and external resources. We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">9. Children's Privacy</h2>
          <p className="text-muted-foreground">
            Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">10. International Data Transfers</h2>
          <p className="text-muted-foreground">
            If you are located outside our operating region, please note that your information may be transferred to and processed in countries with different data protection laws. We ensure appropriate safeguards are in place for such transfers.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">11. Changes to This Policy</h2>
          <p className="text-muted-foreground">
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date. We encourage you to review this policy periodically.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">12. Contact Us</h2>
          <p className="text-muted-foreground mb-4">
            If you have any questions about this Privacy Policy or our data practices, please contact us:
          </p>
          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="font-medium">Travel Template</p>
            <p className="text-muted-foreground">
              Email: <a href="mailto:contact@example.com" className="text-primary hover:underline">contact@example.com</a>
            </p>
          </div>
        </section>

        <section className="bg-amber-50 dark:bg-amber-950/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
          <h2 className="text-2xl font-semibold mb-4 text-amber-800 dark:text-amber-200">
            ⚠️ Customization Required
          </h2>
          <p className="text-amber-700 dark:text-amber-300">
            This is a template privacy policy. <strong>You must customize this document</strong> to accurately reflect your data collection practices, update contact information, and ensure compliance with applicable laws in your jurisdiction. Consider consulting with a legal professional.
          </p>
        </section>
      </div>
    </div>
  )
}
