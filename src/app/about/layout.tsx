import { Metadata } from "next"
import Navbar from "@/components/Navbar"
export const metadata: Metadata = {
  title: "About | NOR - Digital Development Agency",
  description:
    "Learn more about NOR, our digital development expertise, innovative services, and the passionate team behind your next breakthrough project.",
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
