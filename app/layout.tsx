import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import {
  clinic,
  faqs,
  fullAddress,
  images,
  services,
  siteUrl,
  treatmentModalities
} from "@/lib/clinic-data";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
  fallback: ["Poppins", "system-ui", "sans-serif"]
});

const title = `${clinic.name} | Premium Physiotherapy Clinic in Bangalore North`;
const description =
  "Physiotherapy care in Bangalore North for pain relief, better movement, sports injury rehabilitation, post-surgical recovery, and home physiotherapy.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: clinic.name,
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg"
  },
  keywords: [
    clinic.name,
    "Dr. Akshatha Nagarajappa PT",
    "physiotherapy clinic Bangalore North",
    "rehabilitation clinic Bangalore",
    "home visit physiotherapy",
    "pain management physiotherapy",
    "sports injury rehabilitation"
  ],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: clinic.name,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: images.hero,
        width: 1600,
        height: 1067,
        alt: `${clinic.name} physiotherapy care`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [images.hero]
  },
  robots: {
    index: false,
    follow: false
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1F4D"
};

const addressSchema = {
  "@type": "PostalAddress",
  streetAddress: "#95 Andrahalli, Near Government School",
  addressLocality: "Bangalore North",
  addressRegion: "Karnataka",
  postalCode: "560091",
  addressCountry: "IN"
};

const openingHoursSpecification = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "14:00"
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "17:00",
    closes: "21:00"
  }
];

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: clinic.name,
  url: siteUrl,
  telephone: [clinic.primaryPhone.display, clinic.secondaryPhone.display],
  email: clinic.email.display,
  foundingDate: "2026-06-17",
  address: addressSchema,
  openingHoursSpecification,
  image: images.hero
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: clinic.name,
  url: siteUrl,
  logo: `${siteUrl}/anck-logo.png`,
  email: clinic.email.display,
  telephone: clinic.primaryPhone.display,
  address: addressSchema,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: clinic.primaryPhone.display,
    contactType: "appointments and patient enquiries",
    areaServed: "Bangalore North",
    availableLanguage: ["English", "Kannada", "Hindi"]
  }
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: clinic.name,
  url: siteUrl,
  description,
  publisher: {
    "@type": "Organization",
    name: clinic.name
  }
};

const medicalBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: clinic.name,
  url: siteUrl,
  telephone: [clinic.primaryPhone.display, clinic.secondaryPhone.display],
  email: clinic.email.display,
  address: addressSchema,
  openingHoursSpecification,
  medicalSpecialty: "Physiotherapy"
};

const medicalClinicSchema = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "MedicalBusiness"],
  name: clinic.name,
  url: siteUrl,
  telephone: [clinic.primaryPhone.display, clinic.secondaryPhone.display],
  email: clinic.email.display,
  address: addressSchema,
  areaServed: fullAddress,
  additionalType: "https://schema.org/PhysicalTherapy",
  medicalSpecialty: "Physiotherapy",
  openingHoursSpecification,
  employee: {
    "@type": "Person",
    name: clinic.doctor,
    description: clinic.experience
  },
  availableService: [
    ...services.map((service) => ({
      "@type": "MedicalTherapy",
      name: service.title,
      description: service.conditions.join(", ")
    })),
    ...treatmentModalities.map((treatment) => ({
      "@type": "MedicalTherapy",
      name: treatment.title,
      description: treatment.items.join(", ")
    }))
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer
    }
  }))
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl
    },
    {
      "@type": "ListItem",
      position: 2,
      name: clinic.name,
      item: siteUrl
    }
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={plusJakartaSans.variable}>
      <body className="font-sans antialiased">
        {children}
        {[
          localBusinessSchema,
          organizationSchema,
          webSiteSchema,
          medicalBusinessSchema,
          medicalClinicSchema,
          faqSchema,
          breadcrumbSchema
        ].map((schema, index) => (
          <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        ))}
      </body>
    </html>
  );
}
