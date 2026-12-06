import type { Metadata } from "next";
import { Geist } from "next/font/google";
import MotionProvider from "./motion-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kelen Eyewear — See things differently",
  description:
    "Considered frames for wherever the day takes you. Discover independent eyewear by Kelen.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
