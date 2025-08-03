import { Metadata } from "next"
import Navbar from "@/components/Navbar"
export const metadata: Metadata = {
  title: "Trust & Safety | NOR - Digital Development Agency",
  description:
    "Learn about our security protocols, data protection policies, and our commitment to ensuring your digital solutions are safe, secure, and built to the highest standards.",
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
