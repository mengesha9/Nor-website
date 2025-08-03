import { Metadata } from "next"
import Navbar from "@/components/Navbar"
export const metadata: Metadata = {
  title: "Quality Assurance | Nor-Tech Solutions",
  description:
    "Learn about our rigorous quality assurance processes, security standards, and our commitment to delivering reliable, secure, and high-performance software solutions.",
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>
  <Navbar />
  {children}
  </>
}
