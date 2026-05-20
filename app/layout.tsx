import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChurnShield – Optimize Cancellation Emails to Reduce Churn",
  description: "A/B test different cancellation flow emails and offers to retain SaaS customers automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e8001f66-e120-41a6-8e35-40aa606ed0cc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
