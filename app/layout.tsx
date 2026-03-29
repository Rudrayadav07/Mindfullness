import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";

import { clinic } from "@/lib/site-data";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(clinic.url),
  title: "Mindfulness | Counselor in Indore for Anxiety, Stress & Emotional Support",
  description:
    "Mindfulness is a calm, confidential counseling practice in Indore offering emotionally safe support for anxiety, stress, relationship concerns, overthinking, burnout, and life transitions.",
  keywords: [
    "counselor in Indore",
    "therapist in Indore",
    "mental health counseling",
    "online counseling session",
    "anxiety support",
    "relationship counseling",
    "stress therapy",
  ],
  openGraph: {
    title: "Mindfulness | Calm, confidential counseling support in Indore",
    description:
      "Warm, professional counseling support for adults, students, couples, and families seeking clarity, emotional balance, and meaningful change.",
    url: clinic.url,
    siteName: "Mindfulness",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: clinic.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mindfulness | Counselor in Indore",
    description:
      "Warm, confidential counseling support for anxiety, stress, relationships, and life transitions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
