import type { Metadata } from "next";
import GuaranteeLookup from "./guarantee-lookup";

export const metadata: Metadata = {
  title: "Guarantee lookup — Kelen Eyewear",
  description: "Look up a Kelen product using its serial number.",
};

export default function GuaranteePage() {
  return <GuaranteeLookup />;
}
