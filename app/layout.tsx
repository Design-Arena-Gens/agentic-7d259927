import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import ThemeRegistry from "../components/ThemeRegistry";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"]
});

export const metadata: Metadata = {
  title: "Agentic Reels Studio",
  description:
    "Autonomous social media agent that crafts story reels and schedules cross-platform publishing."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={roboto.className}>
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
