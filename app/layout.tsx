import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CancelSense – Turn cancellation feedback into retention insights",
  description: "Analyze subscription cancellation reasons and identify patterns to improve retention strategies. Built for SaaS founders and customer success teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c5e4db12-0b9c-4dc1-a5d4-2313256573b1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
