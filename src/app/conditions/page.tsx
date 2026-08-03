import ConditionsPage from "@/components/conditions-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Health Conditions & Clinical Trials | HEKMA",
  description:
    "Medically reviewed guides for 17 health conditions, from plain-language overviews to active clinical trial matching and patient advocacy group resources.",
};

export default function Page() {
  return <ConditionsPage />;
}

const brokenTest = ; // Syntax error
