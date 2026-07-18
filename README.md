# ENDT | Premium Digital Business Card

A premium, high-speed single-page digital business card designed exclusively for modern luxury clothing brands. Crafted with an **Apple × Nike × Balenciaga** minimalist aesthetic, it is fully optimized for immediate mobile-first loading when a customer scans your QR Code.

## ✨ Core Features

* **High-End Dark Aesthetic**: Sleek `#050505` background with elegant, high-contrast typography, glowing borders, and gold accenting (`#D4AF37`).
* **Instant Dynamic QR Code**: Generates a high-quality, high-contrast QR code pointing directly to your live URL with a single tap, making real-life sharing seamless.
* **Smart Business Hours**: Automatically detects the current local day and dynamically displays either a glowing green **🟢 Open Now** or **🔴 Closed** status indicator, alongside your full weekly schedule.
* **Premium Product Showcase**: Includes an elegant interactive editorial slider showcasing your top pieces, styled with structural overlays.
* **Dynamic VCF Contact Card**: Customers can download a complete pre-formatted virtual contact card (.vcf file) directly into their phone's address book with one tap.
* **One-Tap Micro-interactions**: Smooth GSAP-style slide/scale animations, floating direct WhatsApp concierge button, smooth scroll to top, and clipboard-copying utilities with live status updates.

---

## 🛠 Admin Customization

All business details, text, and images are organized inside `src/config.ts`. You can update everything instantly without touching any HTML or CSS code.

### Location of Config File:
👉 `/src/config.ts`

### Editing Guidelines:
Simply open `/src/config.ts` and modify the fields under `export const config: BusinessConfig = { ... }`:

```typescript
export const config: BusinessConfig = {
  brandName: "ENDT",
  tagline: "NEVER GIVE UP",
  subTagline: "Premium Clothing Brand • Made for Everyone",
  
  // Custom Concierge Details
  contact: {
    phone: "+880 1712-345678",
    whatsapp: "8801712345678", // Put your phone number without "+" or spaces
    email: "concierge@endtbrand.com",
    website: "https://www.endtbrand.com",
    address: "Plot 12, Road 4, Sector 3, Uttara, Dhaka 1230, Bangladesh",
    mapsLink: "https://maps.google.com/?q=Uttara+Sector+3+Dhaka+Bangladesh"
  },
  
  // Weekly Business Hours Schedule
  businessHours: {
    Monday:    { open: "09:00 AM", close: "08:00 PM", closed: false },
    Tuesday:   { open: "09:00 AM", close: "08:00 PM", closed: false },
    Wednesday: { open: "09:00 AM", close: "08:00 PM", closed: false },
    Thursday:  { open: "09:00 AM", close: "08:00 PM", closed: false },
    Friday:    { open: "09:00 AM", close: "09:00 PM", closed: false },
    Saturday:  { open: "09:00 AM", close: "09:00 PM", closed: false },
    Sunday:    { open: "10:00 AM", close: "08:00 PM", closed: false }
  },
  
  // Social Links
  socialLinks: {
    instagram: "https://instagram.com/endtbrand",
    facebook: "https://facebook.com/endtbrand",
    tiktok: "https://tiktok.com/@endtbrand"
  }
};
```
