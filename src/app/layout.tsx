import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Codeframe — Beautiful Code Screenshots",
  description:
    "Create beautiful, shareable code screenshots with custom themes and backgrounds.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}
