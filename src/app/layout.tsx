import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/content";
import ThemeToggle from "./ThemeToggle";

// Applies a saved choice before paint, so there is no flash of the wrong theme.
const noFlash = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export const metadata: Metadata = {
  title: profile.name,
  description: `${profile.name}: ${profile.role}, ${profile.affiliation}.`,
  metadataBase: new URL("https://lawrenceonyango.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: noFlash }} /></head>
      <body><ThemeToggle />{children}</body>
    </html>
  );
}
