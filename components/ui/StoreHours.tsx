"use client";

import { businessInfo } from "@/data/business";
import { useLanguage } from "@/lib/LanguageContext";

export function StoreHours({ location }: { location: (typeof businessInfo.addresses)[number] }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-1 text-sm">
      <p>{t.weekdays}: {location.hours.weekdays}</p>
      <p>{t.saturday}: {location.hours.saturday}</p>
      <p>{t.sundayClosed}</p>
    </div>
  );
}
