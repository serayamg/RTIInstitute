import React from "react";
import { getHeaderAcademies } from "@/lib/catalog/queries";
import { getHeaderMenu, getSiteSettings } from "@/lib/cms/settings";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { DeferredPublicDrawers } from "@/components/layout/DeferredOverlays";
import { PdpConsentBanner } from "@/components/shared/PdpConsentBanner";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";

export const dynamic = "force-dynamic";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, menuItems, academyLinks] = await Promise.all([
    getSiteSettings(),
    getHeaderMenu(),
    getHeaderAcademies(),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader menuItems={menuItems} academies={academyLinks} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter settings={settings} />
      <MobileBottomBar />
      <DeferredPublicDrawers />
      <PdpConsentBanner currentPolicyVersion={settings.pdp.policyVersion} />
      <AnalyticsProvider policyVersion={settings.pdp.policyVersion} />
    </div>
  );
}
