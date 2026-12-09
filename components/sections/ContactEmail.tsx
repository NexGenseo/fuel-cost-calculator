"use client";

import * as React from "react";
import { SITE_CONFIG } from "@/lib/seo/site";

export function ContactEmail() {
  const email = SITE_CONFIG.contactEmail;
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!email || !email.includes("@")) {
    return (
      <span className="font-medium text-[var(--ink)]">
        Contact details are coming soon.
      </span>
    );
  }

  const [localPart, domainPart] = email.split("@");

  if (!mounted) {
    return (
      <span className="font-mono text-sm font-semibold text-[var(--accent)]">
        {localPart}
        {"\u0040"}
        {domainPart}
      </span>
    );
  }

  return (
    <a
      href={`mailto:${localPart}@${domainPart}`}
      className="font-mono text-sm font-semibold text-[var(--accent)] underline underline-offset-2 hover:text-[var(--accent-hover)]"
    >
      {localPart}@{domainPart}
    </a>
  );
}
