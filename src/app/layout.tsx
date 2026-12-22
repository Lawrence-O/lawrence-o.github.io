import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/content";

export const metadata: Metadata = {
  title: profile.name,
  description: `${profile.name}: ${profile.role}, ${profile.affiliation}.`,
  metadataBase: new URL("https://lawrenceonyango.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
