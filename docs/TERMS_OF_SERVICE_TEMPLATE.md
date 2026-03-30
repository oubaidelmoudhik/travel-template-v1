# Terms of Service Template Guide

This document explains how to customize the Terms of Service template for your specific business needs.

---

## Overview

The Terms of Service page is located at `app/terms/page.tsx`. It includes a placeholder section highlighting areas requiring customization.

**⚠️ Important:** Terms of Service must comply with applicable laws in your jurisdiction. This template is a starting point only. Consult a legal professional.

---

## Required Customizations

### 1. Business Information

Update the contact section:

```tsx
<div className="bg-muted/50 p-4 rounded-lg">
  <p className="font-medium">Your Company Name</p>
  <p className="text-muted-foreground">
    Email: <a href="mailto:your@email.com">your@email.com</a>
  </p>
  <p className="text-muted-foreground">
    Phone: <a href="tel:+1234567890">+1 (234) 567-890</a>
  </p>
</div>
```

### 2. Jurisdiction

Update Section 14 with your jurisdiction:

```tsx
<p>
  These terms shall be governed by and construed in accordance with the laws of [Your Country/State]. 
  Any disputes shall be subject to the exclusive jurisdiction of the courts of [Your Jurisdiction].
</p>
```

---

## Business-Specific Customizations

### 1. Booking Terms

Review and customize Section 3 based on your booking process:

```tsx
<h3 className="text-xl font-medium mb-2">3.1 Booking Process</h3>
<p>
  Describe your specific booking process here. For example:
  - How bookings are made (form, WhatsApp, email)
  - When bookings are confirmed
  - Any required deposits
</p>
```

### 2. Cancellation Policy

Update the cancellation table in Section 4.1:

| Time Before Tour | Refund Percentage |
|-----------------|------------------|
| More than 30 days | 100% refund |
| 15-30 days | 75% refund |
| 7-14 days | 50% refund |
| Less than 7 days | No refund |

**Considerations:**
- Peak season may have different terms
- Custom/private tours may have different terms
- Weather-dependent activities may have special policies

### 3. Payment Terms

Update Section 5 with your payment details:

```tsx
<section>
  <h2 className="text-2xl font-semibold mb-4">5. Payment Terms</h2>
  <ul className="list-disc pl-6 space-y-2">
    <li>Deposit: 30% to secure booking</li>
    <li>Balance: Due 14 days before tour</li>
    <li>Methods: Bank transfer, PayPal, Credit card</li>
    <li>Currency: [Your currency]</li>
  </ul>
</section>
```

---

## Travel-Specific Considerations

### 1. Tour Requirements

Add specific requirements for your tours:

```tsx
<section>
  <h2 className="text-2xl font-semibold mb-4">8. Tour Requirements</h2>
  
  <h3>8.1 Physical Fitness</h3>
  <p>
    Our tours range from easy to challenging. Please review difficulty ratings 
    and ensure you meet the physical requirements before booking.
  </p>
  
  <h3>8.2 Equipment</h3>
  <p>
    Recommended equipment:
    - Comfortable hiking shoes
    - Sunscreen and hat
    - Water bottle
    - Camera
  </p>
</section>
```

### 2. Weather Policy

Add weather-related terms:

```tsx
<section>
  <h2 className="text-2xl font-semibold mb-4">Weather Policy</h2>
  <p>
    Tours operate in various weather conditions. In case of severe weather:
    - We may modify the itinerary
    - Alternative dates will be offered
    - Full refund if tour is cancelled
  </p>
</section>
```

### 3. Travel Insurance

Add recommendation for travel insurance:

```tsx
<section>
  <h2 className="text-2xl font-semibold mb-4">Travel Insurance</h2>
  <p>
    We strongly recommend purchasing comprehensive travel insurance that covers:
    - Trip cancellation
    - Medical emergencies
    - Lost or damaged belongings
    - Adventure activities (if applicable)
  </p>
</section>
```

---

## Liability Customization

### Standard Limitation of Liability

```tsx
<section>
  <h2 className="text-2xl font-semibold mb-4">Limitation of Liability</h2>
  <p>
    To the maximum extent permitted by law:
  </p>
  <ul className="list-disc pl-6 space-y-2">
    <li>Our total liability shall not exceed the booking amount</li>
    <li>We are not liable for indirect, consequential, or punitive damages</li>
    <li>We are not liable for third-party provider actions</li>
    <li>You assume risks associated with travel activities</li>
  </ul>
</section>
```

---

## Force Majeure

Add comprehensive force majeure terms:

```tsx
<section>
  <h2 className="text-2xl font-semibold mb-4">Force Majeure</h2>
  <p>
    Neither party shall be liable for failures or delays caused by events beyond reasonable control, including:
  </p>
  <ul className="list-disc pl-6 space-y-2">
    <li>Natural disasters (earthquakes, floods, hurricanes)</li>
    <li>Weather conditions affecting safety</li>
    <li>Government actions, travel bans, or restrictions</li>
    <li>Public health emergencies or pandemics</li>
    <li>War, terrorism, or civil unrest</li>
    <li>Infrastructure failures beyond our control</li>
  </ul>
  <p>
    In force majeure events, we will offer alternative dates or a credit voucher for future use.
  </p>
</section>
```

---

## Implementation Checklist

Before publishing your Terms of Service:

- [ ] Updated company name and contact info
- [ ] Customized booking process description
- [ ] Set appropriate cancellation policy
- [ ] Defined payment terms and methods
- [ ] Added tour requirements
- [ ] Set jurisdiction and governing law
- [ ] Reviewed liability limitations
- [ ] Added force majeure terms
- [ ] Added weather policy (if applicable)
- [ ] Reviewed by legal professional
- [ ] Linked from footer
- [ ] Linked from booking confirmation emails
- [ ] Updated date to current

---

## Additional Sections to Consider

Depending on your business, you may need to add:

### Accessibility Policy
```tsx
<section>
  <h2>Accessibility</h2>
  <p>
    We strive to make our tours accessible to all. Please contact us to discuss 
    any accessibility requirements.
  </p>
</section>
```

### Dietary Requirements
```tsx
<section>
  <h2>Dietary Requirements</h2>
  <p>
    Please inform us of any dietary restrictions or allergies at least 48 hours 
    before your tour. While we will accommodate where possible, we cannot guarantee 
    allergen-free environments.
  </p>
</section>
```

### Photo/Video Consent
```tsx
<section>
  <h2>Photography and Video</h2>
  <p>
    We may take photos or videos during tours for promotional purposes. 
    Please inform us if you do not consent to being photographed.
  </p>
</section>
```

---

## Best Practices

1. **Be Clear:** Use plain language, avoid legal jargon
2. **Be Specific:** Detail policies with actual percentages, timeframes
3. **Be Fair:** Ensure terms are reasonable and balanced
4. **Be Accessible:** Make the policy easy to find
5. **Be Current:** Update when business practices change
6. **Get Legal Review:** Professional review is recommended

---

## Resources

- FTC Business Guide: https://www.ftc.gov/business-guidance
- EU Consumer Rights: https://europa.eu/youreurope/citizens/consumers/index_en.htm
- UK Consumer Rights: https://www.gov.uk/consumer-protection-rights

---

## Legal Disclaimer

**This template is for informational purposes only and does not constitute legal advice. Terms of Service requirements vary by jurisdiction and business type. Consult with a qualified attorney to ensure your terms are legally compliant and appropriate for your specific business.**

---

## Next Steps

1. Customize `app/terms/page.tsx` with your business information
2. Update cancellation and payment policies
3. Set your jurisdiction and governing law
4. Add travel-specific terms as needed
5. Review with legal counsel
6. Update footer links
7. Review annually or when practices change
