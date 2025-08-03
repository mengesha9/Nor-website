import type { Metadata } from "next";
import "@/app/globals.css";
import "@/styles/index.scss";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import ScriptLoader from "../components/ScriptLoader";

export const metadata: Metadata = {
  title: "NOR - Think It. We Build It | Digital Development Agency",
  description:
    "NOR transforms your ideas into reality. Expert digital development agency specializing in web applications, mobile apps, and scalable digital solutions. Get your free consultation today.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager Script */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-M94D2FLF');`,
          }}
        />

        {/* Using system fonts for better performance and reliability */}

        {/* Additional SEO Meta Tags */}
        <meta name="author" content="NOR Digital Development Agency" />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />
        <link rel="canonical" href="https://nortech.dev" />

        {/* Meta Tags */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Primary Meta Tags */}
        <meta
          name="title"
          content="NOR - Think It. We Build It | Digital Development Agency"
        />
        <meta
          name="description"
          content="NOR transforms your ideas into reality. Expert digital development agency specializing in web applications, mobile apps, and scalable digital solutions. Get your free consultation today."
        />
        <meta
          name="keywords"
          content="digital development agency, web development, mobile app development, software development, custom software, web applications, digital solutions, React development, Next.js, TypeScript, consultation, NOR"
        />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://nortech.dev" />
        <meta
          property="og:title"
          content="NOR - Think It. We Build It | Digital Development Agency"
        />
        <meta
          property="og:description"
          content="Transform your ideas into reality with NOR. Expert digital development agency specializing in web applications, mobile apps, and scalable digital solutions."
        />
        <meta
          property="og:image"
          content="https://nortech.dev/og-image.png"
        />
        <meta property="og:site_name" content="NOR - Digital Development Agency" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="NOR - Think It. We Build It | Digital Development Agency"
        />
        <meta
          name="twitter:description"
          content="Transform your ideas into reality with NOR. Expert digital development agency specializing in web applications, mobile apps, and scalable digital solutions."
        />
        <meta
          name="twitter:image"
          content="https://nortech.dev/og-image.png"
        />

        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "NOR",
              "legalName": "NOR Digital Development Agency",
              "description": "Expert digital development agency specializing in web applications, mobile apps, and scalable digital solutions.",
              "url": "https://nortech.dev",
              "logo": "https://nortech.dev/logo.png",
              "foundingDate": "2023",
              "founders": [
                {
                  "@type": "Person",
                  "name": "NOR Team"
                }
              ],
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "Global"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "url": "https://nortech.dev"
              },
              "sameAs": [
                "https://github.com/fitsumabyu/nor"
              ],
              "knowsAbout": [
                "Web Development",
                "Mobile App Development",
                "React Development",
                "Next.js Development",
                "TypeScript",
                "JavaScript",
                "Digital Solutions",
                "Software Development",
                "Web Applications"
              ],
              "serviceType": "Digital Development Services",
              "areaServed": "Worldwide"
            })
          }}
        />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M94D2FLF"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}

        
      </body>
    </html>
  );
}
