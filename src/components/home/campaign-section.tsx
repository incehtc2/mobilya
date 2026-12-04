import { getDiscountedProducts } from "@/lib/catalog";
import { CampaignSectionClient } from "./campaign-section-client";

export function CampaignSection() {
  return <CampaignSectionClient products={getDiscountedProducts(3)} />;
}
