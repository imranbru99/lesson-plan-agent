import type { Metadata } from "next";

export function pageMeta(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary", title, description },
  };
}

export const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/how-it-works",
  "/the-card",
  "/the-week",
  "/sample-week",
  "/features",
  "/pricing",
  "/faq",
  "/blog",
  "/contact",
  "/privacy",
  "/terms",
  "/disclaimer",
  "/accessibility",
  "/login",
  "/register",
] as const;
