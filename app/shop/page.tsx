import type { Metadata } from "next";
import ShopCollection from "./shop-collection";

export const metadata: Metadata = {
  title: "Shop frames — Kelen Eyewear",
  description:
    "Explore the complete Kelen eyewear collection and find a frame that feels like you.",
};

export default function ShopPage() {
  return <ShopCollection />;
}
