import type { Metadata } from "next";
import DesignSystemShowcase from "./showcase-client";

export const metadata: Metadata = {
  title: "Design System — Seven Oak 2027",
  description:
    "Interactive Stitch + shadcn/ui rapid-prototyping sticker sheet for Seven Oak.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DesignSystemPage() {
  return <DesignSystemShowcase />;
}
