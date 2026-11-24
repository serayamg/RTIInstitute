"use client";

import dynamic from "next/dynamic";
import { useApp } from "@/components/providers/AppProviders";

const PriceUnlockModal = dynamic(
  () => import("@/components/shared/PriceUnlockModal").then((mod) => mod.PriceUnlockModal),
  { ssr: false },
);

const QuoteCartDrawer = dynamic(
  () => import("@/components/layout/QuoteCartDrawer").then((mod) => mod.QuoteCartDrawer),
  { ssr: false },
);

const CompareDrawer = dynamic(
  () => import("@/components/catalog/CompareDrawer").then((mod) => mod.CompareDrawer),
  { ssr: false },
);

export function DeferredPriceUnlockModal() {
  const { priceModalOpen } = useApp();
  if (!priceModalOpen) return null;
  return <PriceUnlockModal />;
}

export function DeferredPublicDrawers() {
  const { cartOpen, compareList } = useApp();
  return (
    <>
      {cartOpen ? <QuoteCartDrawer /> : null}
      {compareList.length > 0 ? <CompareDrawer /> : null}
    </>
  );
}
