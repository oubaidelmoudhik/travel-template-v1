import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions for using our services",
}

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-2">Terms of Service</h1>
      <p className="text-muted-foreground mb-8">Last updated: February 1, 2025</p>

      <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
          <p className="text-muted-foreground mb-4">
            By accessing and using this website, you accept and agree to be bound by the terms and conditions of this agreement. If you do not agree to abide by these terms, please do not use this service.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">2. Description of Services</h2>
          <p className="text-muted-foreground mb-4">
            We provide a platform for travel booking services, including:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Tour booking and reservation services</li>
            <li>Camping experience reservations</li>
            <li>Information about travel destinations and experiences</li>
            <li>Customer support for booking inquiries</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">3. Booking Terms</h2>
          
          <h3 className="text-xl font-medium mb-2">3.1 Booking Process</h3>
          <p className="text-muted-foreground mb-4">
            Bookings are made through our website contact form or WhatsApp. A booking request does not constitute a confirmed reservation. We will confirm availability and pricing before finalizing any booking.
          </p>

          <h3 className="text-xl font-medium mb-2">3.2 Pricing</h3>
          <p className="text-muted-foreground mb-4">
            All prices displayed on our website are in USD and are subject to change without notice. Final pricing will be confirmed at the time of booking. Prices may vary based on:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Group size</li>
            <li>Season and availability</li>
            <li>Customization requirements</li>
            <li>Additional services or upgrades</li>
          </ul>

          <h3 className="text-xl font-medium mb-2">3.3 Confirmation</h3>
          <p className="text-muted-foreground">
            Bookings are confirmed only after receiving a confirmation email or message from us. Please review all details carefully and contact us immediately if there are any discrepancies.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">4. Cancellation Policy</h2>
          
          <h3 className="text-xl font-medium mb-2">4.1 Cancellation by Customer</h3>
          <div className="bg-muted/50 p-4 rounded-lg mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left font-medium">Time Before Tour</th>
                  <th className="text-left font-medium">Refund Percentage</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr><td>More than 14 days</td><td>100% refund</td></tr>
                <tr><td>7-14 days</td><td>50% refund</td></tr>
                <tr><td>Less than 7 days</td><td>No refund</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-muted-foreground mb-4">
            Cancellation requests must be submitted in writing via email or our contact form.
          </p>

          <h3 className="text-xl font-medium mb-2">4.2 Cancellation by Us</h3>
          <p className="text-muted-foreground mb-4">
            We reserve the right to cancel tours due to weather conditions, safety concerns, or insufficient participants. In such cases, we will provide a full refund or offer an alternative date.
          </p>

          <h3 className="text-xl font-medium mb-2">4.3 No-Show Policy</h3>
          <p className="text-muted-foreground">
            Customers who fail to appear for their scheduled tour without prior notice will forfeit the full booking amount.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">5. Payment Terms</h2>
          <p className="text-muted-foreground mb-4">
            Payment terms will be communicated at the time of booking confirmation. Standard terms include:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>A deposit may be required to secure your booking</li>
            <li>Balance payment is typically due before the tour date</li>
            <li>Payment methods: Bank transfer, PayPal, or as arranged</li>
            <li>Currency: USD unless otherwise specified</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">6. Customer Responsibilities</h2>
          <p className="text-muted-foreground mb-4">
            As a customer, you agree to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Provide accurate and complete information during booking</li>
            <li>Arrive at designated meeting points on time</li>
            <li>Follow safety guidelines and instructions from guides</li>
            <li>Respect local customs, culture, and environment</li>
            <li>Ensure you have appropriate travel insurance</li>
            <li>Inform us of any medical conditions or special requirements</li>
            <li>Travel at your own risk</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">7. Limitation of Liability</h2>
          <p className="text-muted-foreground mb-4">
            To the fullest extent permitted by law:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>We are not liable for any indirect, incidental, or consequential damages</li>
            <li>Our liability is limited to the amount paid for the specific service</li>
            <li>We are not responsible for personal injury or property damage during tours</li>
            <li>We are not liable for third-party service failures</li>
            <li>We recommend obtaining comprehensive travel insurance</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">8. Tour Requirements</h2>
          
          <h3 className="text-xl font-medium mb-2">8.1 Physical Requirements</h3>
          <p className="text-muted-foreground mb-4">
            Some tours may require moderate physical fitness. Please review tour descriptions carefully and consult with us if you have any concerns about physical requirements.
          </p>

          <h3 className="text-xl font-medium mb-2">8.2 Health and Safety</h3>
          <p className="text-muted-foreground mb-4">
            You must:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Disclose relevant medical conditions</li>
            <li>Follow guide instructions for safety</li>
            <li>Wear appropriate clothing and footwear</li>
            <li>Use provided safety equipment</li>
          </ul>

          <h3 className="text-xl font-medium mb-2">8.3 Age Requirements</h3>
          <p className="text-muted-foreground">
            Minimum age requirements vary by tour. Children under 18 typically require adult supervision. Please inquire about specific requirements for your tour.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">9. Intellectual Property</h2>
          <p className="text-muted-foreground mb-4">
            All content on this website, including text, images, and design, is protected by copyright. You may not reproduce, distribute, or create derivative works without our express written permission.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">10. Website Use</h2>
          <p className="text-muted-foreground mb-4">
            You agree not to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Use the website for any unlawful purpose</li>
            <li>Attempt to gain unauthorized access</li>
            <li>Interfere with the website's operation</li>
            <li>Use automated systems to access the website</li>
            <li>Collect user information without consent</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">11. Third-Party Services</h2>
          <p className="text-muted-foreground mb-4">
            Our services may involve third-party providers for transportation, accommodation, or activities. We are not responsible for the acts or omissions of these third parties.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">12. Force Majeure</h2>
          <p className="text-muted-foreground mb-4">
            We are not liable for failures or delays caused by circumstances beyond our control, including but not limited to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>Natural disasters and weather conditions</li>
            <li>Political unrest or civil disturbances</li>
            <li>Government actions or travel restrictions</li>
            <li>Public health emergencies</li>
            <li>Infrastructure failures</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">13. Modifications to Terms</h2>
          <p className="text-muted-foreground mb-4">
            We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting on the website. Your continued use of our services constitutes acceptance of the modified terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">14. Governing Law</h2>
          <p className="text-muted-foreground mb-4">
            These terms shall be governed by and construed in accordance with the laws of [Your Jurisdiction]. Any disputes shall be subject to the exclusive jurisdiction of the courts of [Your Jurisdiction].
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">15. Contact Information</h2>
          <p className="text-muted-foreground mb-4">
            For questions about these Terms of Service, please contact us:
          </p>
          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="font-medium">Travel Template</p>
            <p className="text-muted-foreground">
              Email: <a href="mailto:contact@example.com" className="text-primary hover:underline">contact@example.com</a>
            </p>
            <p className="text-muted-foreground">
              Phone: <a href="tel:+1234567890" className="text-primary hover:underline">+1 (234) 567-890</a>
            </p>
          </div>
        </section>

        <section className="bg-amber-50 dark:bg-amber-950/20 p-6 rounded-lg border border-amber-200 dark:border-amber-800">
          <h2 className="text-2xl font-semibold mb-4 text-amber-800 dark:text-amber-200">
            ⚠️ Customization Required
          </h2>
          <p className="text-amber-700 dark:text-amber-300">
            This is a template terms of service. <strong>You must customize this document</strong> to accurately reflect your business practices, update cancellation policies, payment terms, jurisdiction, and contact information. Consider consulting with a legal professional.
          </p>
        </section>
      </div>
    </div>
  )
}
