"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  Home as HomeIcon,
  BookOpen,
  PenTool,
  Timer,
  BookX,
  Settings as SettingsIcon,
  Info as InfoIcon,
  Menu as MenuIcon,
  X as CloseIcon,
  Sun,
  Moon,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { Link } from "./Nav";
import { Logo } from "./Logo";
import { useSettings } from "../store";

export function AppShell({ children }: { children: ReactNode }) {
  const { t, settings, update } = useSettings();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname() || "/";

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  if (pathname === "/exam/run") {
    return <>{children}</>;
  }

  const isActive = (to: string, end?: boolean) =>
    end ? pathname === to : pathname === to || pathname.startsWith(`${to}/`);

  const mainNav = [
    { to: "/", label: t("nav.home"), icon: HomeIcon, end: true },
    { to: "/lessons", label: t("nav.lessons"), icon: BookOpen },
    { to: "/practice", label: t("nav.practice"), icon: PenTool },
    { to: "/exam", label: t("nav.exam"), icon: Timer },
  ];
  const secondaryNav = [
    { to: "/mistakes", label: t("nav.mistakes"), icon: BookX },
    { to: "/settings", label: t("nav.settings"), icon: SettingsIcon },
    { to: "/about", label: t("nav.about"), icon: InfoIcon },
  ];

  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900 md:flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-blue-600 focus:px-4 focus:py-2.5 focus:font-semibold focus:text-white focus:shadow-lg"
      >
        {t("a11y.skip")}
      </a>

      {/* Desktop Left Sidebar */}
      <aside className="hidden md:sticky md:top-0 md:flex md:h-dvh md:w-64 md:shrink-0 md:flex-col md:border-r md:border-zinc-200 md:bg-white">
        <div className="flex h-16 items-center justify-between border-b border-zinc-200 px-6">
          <Link to="/" className="flex items-center gap-2.5 text-base font-bold tracking-tight text-zinc-900">
            <Logo className="h-9 w-9 rounded-[10px] shadow-sm" />
            <span>{t("app.name")}</span>
          </Link>
          <button
            type="button"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
            onClick={() => update({ dark: !settings.dark })}
            aria-label={t("settings.dark")}
          >
            {settings.dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        <nav aria-label={t("a11y.navLabel")} className="flex flex-1 flex-col justify-between overflow-y-auto p-4">
          <div className="space-y-1">
            {mainNav.map((n) => {
              const Icon = n.icon;
              const active = isActive(n.to, n.end);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    active ? "bg-blue-50 text-blue-700" : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{n.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="space-y-1 border-t border-zinc-200 pt-4">
            {secondaryNav.map((n) => {
              const Icon = n.icon;
              const active = isActive(n.to);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    active ? "bg-blue-50 text-blue-700" : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{n.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Header */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-zinc-200 bg-white/95 px-4 backdrop-blur-md md:hidden">
          <Link to="/" className="flex items-center gap-2 text-base font-bold tracking-tight text-zinc-900">
            <Logo className="h-7 w-7 rounded-lg" />
            <span>{t("app.name")}</span>
          </Link>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-zinc-600 hover:bg-zinc-100"
              onClick={() => update({ dark: !settings.dark })}
              aria-label={t("settings.dark")}
            >
              {settings.dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-zinc-700 hover:bg-zinc-100"
              onClick={() => setDrawerOpen(true)}
              aria-label={t("nav.main")}
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs md:hidden" onClick={() => setDrawerOpen(false)}>
            <div className="flex h-full w-72 flex-col bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex h-14 items-center justify-between border-b border-zinc-200 px-5">
                <span className="font-bold text-zinc-900">{t("nav.main")}</span>
                <button
                  type="button"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-zinc-600 hover:bg-zinc-100"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={t("common.close")}
                >
                  <CloseIcon className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 space-y-6 overflow-y-auto p-4">
                <div className="space-y-1">
                  {secondaryNav.map((n) => {
                    const Icon = n.icon;
                    const active = isActive(n.to);
                    return (
                      <Link
                        key={n.to}
                        to={n.to}
                        className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                          active ? "bg-zinc-100 font-semibold text-zinc-900" : "text-zinc-600 hover:bg-zinc-100"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                          <span>{n.label}</span>
                        </span>
                        <ChevronRight className="h-4 w-4 opacity-40" />
                      </Link>
                    );
                  })}
                  <Link
                    to="/privacy"
                    className="flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100"
                  >
                    <span className="flex items-center gap-3">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      <span>{t("nav.privacy")}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 opacity-40" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 pt-5 pb-24 sm:px-6 md:px-10 md:py-8">
          {children}
        </main>

        {/* Mobile Bottom Navigation */}
        <nav
          aria-label={t("a11y.navLabel")}
          className="fixed inset-x-0 bottom-0 z-30 flex border-t border-zinc-200 bg-white/95 px-1 py-1 backdrop-blur-md md:hidden"
        >
          {mainNav.map((n) => {
            const Icon = n.icon;
            const active = isActive(n.to, n.end);
            return (
              <Link
                key={n.to}
                to={n.to}
                className={`flex min-h-13 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-center text-[11px] font-semibold leading-tight transition-colors ${
                  active ? "bg-blue-50 text-blue-700" : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="truncate">{n.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
