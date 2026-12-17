"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useState } from "react";
import { CLINIC, SERVICES } from "@/lib/clinic-config";

export default function CalBookingEmbed() {
  const [selected, setSelected] = useState(SERVICES[0]);

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "teradent-booking" });
      cal("ui", {
        theme: "dark",
        cssVarsPerTheme: {
          dark: {
            "cal-brand": "#d4af5a",
            "cal-bg": "#130f1c",
            "cal-bg-emphasis": "#241738",
          },
          light: {
            "cal-brand": "#3e2561",
          },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {SERVICES.map((service) => {
          const active = service.slug === selected.slug;
          return (
            <button
              key={service.slug}
              type="button"
              onClick={() => setSelected(service)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active
                  ? "bg-gradient-to-r from-plum to-plum-soft text-white ring-1 ring-gold"
                  : "border border-gold/25 bg-obsidian-card text-slate-300 hover:border-gold/60"
              }`}
            >
              {service.name}
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-2xl border border-gold/25 bg-obsidian-card p-2">
        <Cal
          key={selected.calEventSlug}
          namespace="teradent-booking"
          calLink={`${CLINIC.calUsername}/${selected.calEventSlug}`}
          style={{ width: "100%", minHeight: "620px", overflow: "scroll" }}
          config={{ layout: "month_view", theme: "dark" }}
        />
      </div>
    </div>
  );
}