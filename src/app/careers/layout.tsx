import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers | NOR - Digital Development Agency",
  description:
    "Join NOR's innovative team and help shape the future of digital development. Explore exciting opportunities in web development, AI, mobile apps, and more. Build your career with cutting-edge projects.",
  keywords: "careers, jobs, developer jobs, NOR careers, web development jobs, AI jobs, mobile app development, digital agency careers, remote work, technology jobs",
  openGraph: {
    title: "Careers | NOR - Digital Development Agency",
    description: "Join NOR's innovative team and help shape the future of digital development. Explore exciting opportunities in web development, AI, mobile apps, and more.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers | NOR - Digital Development Agency",
    description: "Join NOR's innovative team and help shape the future of digital development. Explore exciting opportunities in web development, AI, mobile apps, and more.",
  },
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
} 