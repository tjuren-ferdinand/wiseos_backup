"use client";

import { useEffect } from "react";
import { actions, useStore } from "@/lib/store";

/**
 * Hämtar klasser, prov och rättningsresultat från backend en gång vid mount.
 * Renderar inget - lägg i root layout ovanför sidorna som konsumerar store:n.
 */
export default function StoreHydrator() {
  const hydrated = useStore((s) => s.hydrated);
  const error = useStore((s) => s.error);

  useEffect(() => {
    if (!hydrated) {
      actions.hydrate();
    }
  }, [hydrated]);

  if (error && !hydrated) {
    return (
      <div className="mx-auto mt-24 max-w-lg rounded-[14px] border border-red-200 bg-red-50 p-5 text-[14px] text-red-700">
        Kunde inte ansluta till backend: {error}. Kontrollera att API-servern körs.
      </div>
    );
  }

  return null;
}
