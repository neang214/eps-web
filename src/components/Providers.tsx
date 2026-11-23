"use client";

import { useEffect, type ReactNode } from "react";
import { flushAnalyticsQueue } from "../lib/analytics";
import { loadRules } from "../lib/rules";
import { ContentProvider, SettingsProvider, useSettings } from "../store";
import Onboarding from "../views/Onboarding";
import { AppShell } from "./AppShell";

function ClientBoot({ children }: { children: ReactNode }) {
  const { ready, settings } = useSettings();

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    void loadRules();
    if (settings.analyticsOptIn) void flushAnalyticsQueue();
  }, [ready, settings.analyticsOptIn]);

  // Keep static/SSR HTML rendered for SEO crawlers; show language onboarding as an overlay only on first browser visit.
  return (
    <>
      <AppShell>{children}</AppShell>
      {ready && !settings.language && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-zinc-50">
          <Onboarding />
        </div>
      )}
    </>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SettingsProvider>
      <ContentProvider>
        <ClientBoot>{children}</ClientBoot>
      </ContentProvider>
    </SettingsProvider>
  );
}
