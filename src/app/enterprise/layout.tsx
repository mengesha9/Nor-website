import { Metadata } from "next";
import Navbar from "@/components/Navbar";
export const metadata: Metadata = {
  title: "Enterprise Solutions | Nor-Tech Solutions",
  description:
    "Comprehensive enterprise software solutions including custom applications, digital transformation, cloud migration, and technical consulting for large organizations.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <> 
  <Navbar />
  {children}</>;
}
