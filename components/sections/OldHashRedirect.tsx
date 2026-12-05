"use client";

import * as React from "react";
import { getOldConsumptionRedirectUrl } from "@/lib/seo/redirects";

export function OldHashRedirect() {
  React.useEffect(() => {
    const target = getOldConsumptionRedirectUrl(window.location.hash);
    if (target) {
      window.location.replace(target);
    }
  }, []);

  return null;
}
