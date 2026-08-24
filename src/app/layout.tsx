import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getPageData } from "@/lib/content/getPageData";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPageData("id");
  return { metadataBase: new URL(data.siteUrl) };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
