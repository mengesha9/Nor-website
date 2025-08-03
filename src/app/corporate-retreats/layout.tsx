import { Metadata } from "next";
import Navbar from "@/components/Navbar";
export const metadata: Metadata = {
    title: "Corporate Retreats | NOR - Digital Development Agency",
    description:
      "Transform your team with NOR's corporate development programs. Strategy sessions, technical workshops, and team-building experiences designed to elevate your organization's digital capabilities.",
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
