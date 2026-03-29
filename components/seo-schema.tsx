import { clinic } from "@/lib/site-data";

export function SeoSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: clinic.name,
    alternateName: clinic.nativeName,
    description:
      "Confidential counseling support in Indore for anxiety, stress, emotional overwhelm, burnout, relationships, grief, and life transitions.",
    telephone: "+91 91738 15242",
    url: clinic.url,
    image: clinic.url,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "18-B, Silicon City Main Rd, near Aaradhya Dham mandir, Silicon City",
      addressLocality: "Indore",
      addressRegion: "Madhya Pradesh",
      postalCode: "452012",
      addressCountry: "IN",
    },
    areaServed: ["Indore", "Online"],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: clinic.rating,
      reviewCount: clinic.reviews,
    },
    sameAs: [clinic.mapsHref],
    availableService: [
      "Individual Therapy",
      "Couples Counseling",
      "Teen and Student Counseling",
      "Stress and Anxiety Support",
      "Online Sessions",
      "In-Person Sessions",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
