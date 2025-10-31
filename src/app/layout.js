import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Prefer not to hardcode the site URL. Set NEXT_PUBLIC_SITE_URL in your env.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export const metadata = {
  title: "Pragati Narote | Full-Stack & Backend Engineer",
  description:
    "Full-Stack & Backend Engineer pursuing MS in Information Systems at Northeastern University. Spring Boot, Java, React/Next.js, Node.js, AWS, Kafka/Avro, PostgreSQL, and cloud-native architectures.",
  keywords:
    "Pragati Narote, Full Stack Developer, Backend Engineer, Software Engineer, Java, Spring Boot, React, Next.js, Node.js, JavaScript, TypeScript, AWS, Kafka, Avro, PostgreSQL, MySQL, MongoDB, Python, Data Engineering, Microservices, Cloud, CI/CD",
  authors: [{ name: "Pragati Narote" }],
  creator: "Pragati Narote",
  openGraph: {
    title: "Pragati Narote — Full-Stack & Backend Engineer",
    description:
      "Building reliable, scalable systems with Java/Spring Boot, React/Next.js, Node.js, AWS, and Kafka/Avro. MSIS @ Northeastern University.",
    url: SITE_URL,
    siteName: "Pragati Narote Portfolio",
    images: [
      {
        url: "/myself.png",
        width: 1200,
        height: 630,
        alt: "Pragati Narote — Full-Stack & Backend Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pragati Narote — Full-Stack & Backend Engineer",
    description:
      "MSIS @ Northeastern | Java/Spring Boot, React/Next.js, Node.js, AWS, Kafka/Avro, PostgreSQL | Building cloud-native apps.",
    images: ["/myself.png"],
  },
  icons: {
    icon: "/myself.png",
    shortcut: "/myself.png",
    apple: "/myself.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#ff6b35" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="Pragati Narote" />
        <link rel="canonical" href={SITE_URL} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
