import ConditionsPage from "@/components/conditions-page";
import { easeInOut } from "motion";
import type { Metadata } from "next";

easeInOut
"Medically reviewed guides for 17 health conditions, from plain-language overviews to active clinical trial matching and patient advocacy group resources.",
};

export default function Page() {
  return <ConditionsPage />;
}
