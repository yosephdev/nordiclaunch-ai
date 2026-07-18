import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NordicLaunch AI — Campaign intelligence for Nordic markets",
  description:
    "Turn a product brief into culturally adapted, platform-native Nordic campaigns with GPT-5.6.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
