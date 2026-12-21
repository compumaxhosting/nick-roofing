import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "Book a Roofing Appointment | Nick Roofing",
  description:
    "Request a roofing appointment with Nick Roofing in Hawthorne, NJ. Schedule service for roof repair, replacement, siding, gutters, skylights, or waterproofing.",
  alternates: {
    canonical: "https://www.nickroofing.com/book-appointment",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Book a Roofing Appointment | Nick Roofing",
    description:
      "Schedule roofing, siding, gutter, skylight, or waterproofing service in Northern New Jersey.",
    url: "https://www.nickroofing.com/book-appointment",
    siteName: "Nick Roofing",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.nickroofing.com/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Nick Roofing appointment",
      },
    ],
  },
};

export default function BookAppointmentLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
