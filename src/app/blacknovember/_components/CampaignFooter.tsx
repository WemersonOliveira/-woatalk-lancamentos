import { InstitutionalFooter } from "@/components/institutional-footer";
import { getPrivacyUrl } from "../_content/privacy.mjs";

export default function CampaignFooter() {
  return (
    <InstitutionalFooter
      privacyHref={getPrivacyUrl()}
      termsHref={process.env.NEXT_PUBLIC_TERMS_URL}
      rulesHref={process.env.NEXT_PUBLIC_RULES_URL}
    />
  );
}
