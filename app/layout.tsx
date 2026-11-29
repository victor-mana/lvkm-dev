import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Victor Mana | AI workflow prototypes",
  description: "AI workflow prototypes for founders, plus selected work in packaging operations and civic technology.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
