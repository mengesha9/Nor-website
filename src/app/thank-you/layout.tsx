import { Metadata } from "next"
import Navbar from "@/components/Navbar"
export const metadata: Metadata = {
  title: "Thank You | NOR - Digital Development Agency",
  description:
    "Thank you for your inquiry. We appreciate your interest in our development services and will be in touch with you shortly to discuss your project.",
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
