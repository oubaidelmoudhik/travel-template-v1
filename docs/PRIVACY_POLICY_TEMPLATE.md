# Privacy Policy Template Guide

This document explains how to customize the privacy policy template for your specific needs.

---

## Overview

The privacy policy is located at `app/privacy/page.tsx`. It includes a placeholder section that highlights areas requiring customization.

**⚠️ Important:** Privacy laws vary by jurisdiction. This template is a starting point only. Consult a legal professional for compliance with GDPR, CCPA, or other applicable regulations.

---

## Required Customizations

### 1. Contact Information

Update the contact section:

```tsx
<div className="bg-muted/50 p-4 rounded-lg">
  <p className="font-medium">Your Company Name</p>
  <p className="text-muted-foreground">
    Email: <a href="mailto:your@email.com" className="text-primary">your@email.com</a>
  </p>
  <p className="text-muted-foreground">
    Phone: <a href="tel:+1234567890" className="text-primary">+1 (234) 567-890</a>
  </p>
  <p className="text-muted-foreground">
    Address: Your Business Address
  </p>
</div>
```

### 2. Data Collection Practices

Review and update Section 1 based on your actual practices:

- What forms do you use?
- What information do you collect?
- Do you use any third-party form services?

### 3. Information Sharing

Update Section 3 to reflect:

- Your email service provider
- WhatsApp usage (or remove if not using)
- Any booking partners or tour operators
- Analytics services (Google Analytics, etc.)

### 4. Data Retention

Update Section 5 with your actual retention periods.

---

## Jurisdiction-Specific Requirements

### European Union (GDPR)

Your privacy policy must include:

- [ ] Legal basis for processing (consent, contract, legitimate interest)
- [ ] Data subject rights detailed explanation
- [ ] International data transfer safeguards
- [ ] Data Protection Officer contact (if applicable)
- [ ] Right to lodge complaints with supervisory authority

**Additional GDPR sections to add:**

```tsx
<section>
  <h2>Legal Basis for Processing</h2>
  <p>We process your personal data based on:</p>
  <ul>
    <li><strong>Consent:</strong> Contact form submissions, marketing communications</li>
    <li><strong>Contract:</strong> Booking inquiries and reservations</li>
    <li><strong>Legitimate Interest:</strong> Analytics, fraud prevention</li>
  </ul>
</section>

<section>
  <h2>International Transfers</h2>
  <p>
    Your data may be transferred to countries outside the European Economic Area (EEA). 
    We ensure appropriate safeguards through:
  </p>
  <ul>
    <li>Standard Contractual Clauses approved by the European Commission</li>
    <li>Transfers to countries with adequate data protection</li>
  </ul>
</section>
```

### California, USA (CCPA/CPRA)

Your privacy policy must include:

- [ ] Categories of personal information collected
- [ ] Purpose of collection
- [ ] Whether information is sold or shared
- [ ] Do Not Sell My Personal Information link
- [ ] California-specific rights

**Additional CCPA sections to add:**

```tsx
<section>
  <h2>California Privacy Rights (CCPA/CPRA)</h2>
  <p>California residents have the right to:</p>
  <ul>
    <li>Know what personal information is collected</li>
    <li>Know how information is used and shared</li>
    <li>Delete personal information</li>
    <li>Opt-out of sale/sharing of personal information</li>
    <li>Non-discrimination for exercising rights</li>
  </ul>
  <p>
    To exercise these rights, contact us. We will respond within 45 days.
  </p>
</section>

<section>
  <h2>Do Not Sell or Share My Personal Information</h2>
  <p>
    We do not sell your personal information. If this changes, we will update 
    this policy and provide an opt-out mechanism.
  </p>
</section>
```

### United Kingdom (UK GDPR)

Similar to EU GDPR requirements. May need to add:

- [ ] UK Information Commissioner's Office (ICO) reference
- [ ] UK-specific supervisory authority

---

## Third-Party Services Checklist

Document all third-party services that process user data:

| Service | Purpose | Privacy Policy Link |
|---------|---------|-------------------|
| WhatsApp | Booking communication | whatsapp.com/legal/privacy |
| Google Analytics | Site analytics | google.com/analytics |
| Email Provider | Contact form | [Your provider] |
| Hosting Provider | Website hosting | [Your provider] |

---

## Cookie Compliance

If using cookies, add a cookie policy section:

```tsx
<section>
  <h2>Cookie Policy</h2>
  <h3>What Are Cookies?</h3>
  <p>Cookies are small text files stored on your device...</p>
  
  <h3>Types of Cookies We Use</h3>
  <ul>
    <li><strong>Essential:</strong> Required for site functionality</li>
    <li><strong>Analytics:</strong> Help us understand usage</li>
    <li><strong>Preferences:</strong> Remember your settings</li>
  </ul>
  
  <h3>Managing Cookies</h3>
  <p>You can control cookies through browser settings...</p>
</section>
```

---

## Implementation Checklist

Before publishing your privacy policy:

- [ ] Updated company name and contact info
- [ ] Customized all sections to reflect actual practices
- [ ] Added jurisdiction-specific requirements (GDPR, CCPA, etc.)
- [ ] Documented all third-party services
- [ ] Added cookie policy (if applicable)
- [ ] Reviewed by legal professional
- [ ] Linked from footer
- [ ] Linked from contact page
- [ ] Updated date to current

---

## Best Practices

1. **Use Plain Language:** Avoid legal jargon when possible
2. **Be Specific:** Clearly state what you collect and why
3. **Keep Updated:** Review annually or when practices change
4. **Be Transparent:** Honesty builds trust
5. **Link Clearly:** Make policy easy to find
6. **Get Legal Review:** Professional review is recommended

---

## Resources

- GDPR Official Guide: https://gdpr.eu/
- CCPA Official Guide: https://oag.ca.gov/privacy/ccpa
- UK GDPR Guide: https://ico.org.uk/for-organisations/
- FTC Privacy Guidelines: https://www.ftc.gov/business-guidance/privacy-security

---

## Legal Disclaimer

**This template is for informational purposes only and does not constitute legal advice. Privacy laws are complex and vary by jurisdiction. Consult with a qualified attorney or privacy professional to ensure compliance with all applicable laws and regulations.**

---

## Next Steps

1. Customize `app/privacy/page.tsx` with your information
2. Create `app/terms/page.tsx` (see TERMS_OF_SERVICE_TEMPLATE.md)
3. Add links to footer and contact page
4. Consider implementing a cookie consent banner
5. Review with legal counsel
