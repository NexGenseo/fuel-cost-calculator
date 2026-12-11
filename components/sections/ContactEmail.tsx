"use client";

import { SITE_CONFIG } from "@/lib/seo/site";

export function ContactEmail() {
  const email = SITE_CONFIG.contactEmail;

  if (!email || !email.includes("@")) {
    return (
      <span className="font-medium text-[var(--ink)]">
        Contact details are coming soon.
      </span>
    );
  }

  const [localPart, domainPart] = email.split("@");

  return (
    <span className="font-mono text-sm font-semibold text-[var(--ink)]">
      {localPart}
      {"\u0040"}
      {domainPart}
    </span>
  );
}
