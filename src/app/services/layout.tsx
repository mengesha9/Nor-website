import { Metadata } from "next";
import Navbar from "@/components/Navbar";
export const metadata: Metadata = {
    title: "Services | Nor-Tech Solutions",
    description:
      "Comprehensive software development services including web applications, mobile apps, cloud solutions, and technical consulting. Transform your business with our expert development team.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>
  <Navbar />
  {children}
  </>;
}
