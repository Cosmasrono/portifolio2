import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Cosmas Cheruiyot Tiongik — Full-Stack Developer & ERP Systems Specialist",
  description:
    "Full-Stack Software Developer, ICT Systems Specialist and Solutions Architect based in Nairobi, Kenya. Specialising in Dynamics 365 Business Central, Laravel, React, Vue.js, Docker, and enterprise integrations.",
  keywords: [
    "Full-Stack Developer",
    "ERP Integration",
    "Dynamics 365 Business Central",
    "Laravel Developer",
    "React Developer",
    "Next.js Developer",
    "ICT Systems Specialist",
    "Cosmas Cheruiyot Tiongik",
    "Cosmas Rono",
    "Nairobi Kenya",
  ],
  openGraph: {
    title: "Cosmas Cheruiyot Tiongik — Full-Stack Developer & ERP Specialist",
    description:
      "ERP integrations, full-stack applications, and enterprise ICT solutions.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans bg-bg text-[#E6EDF3]">
        <div className="noise" />
        {children}
      </body>
    </html>
  );
}
