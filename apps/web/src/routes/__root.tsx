/// <reference types="vite/client" />
import type { ConvexQueryClient } from "@convex-dev/react-query";
import { APP_NAME } from "@nidus-pdf/shared";
import type { QueryClient } from "@tanstack/react-query";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { FileText, LayoutGrid } from "lucide-react";
import { useState } from "react";
import { getSuiteApps, isCurrentApp } from "~/lib/suite";
import appCss from "~/styles/app.css?url";

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
  convexQueryClient: ConvexQueryClient | null;
}>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "color-scheme", content: "dark light" },
      { title: APP_NAME },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  component: RootLayout,
});

function SuiteAppLogo({ id }: { id: "assets" | "pdf" }) {
  if (id === "pdf") {
    return (
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-sm ring-1 ring-black/10">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M7 3.75h6.5L18.25 8.5v11.75A1.75 1.75 0 0 1 16.5 22h-9.5a1.75 1.75 0 0 1-1.75-1.75V5.5A1.75 1.75 0 0 1 7 3.75Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M13.5 3.75V8.5h4.75" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M8.75 13.5h6.5M8.75 16.75h4.25" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      </span>
    );
  }
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950 shadow-sm ring-1 ring-black/10">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M12 3.25 4.25 7.5v9L12 20.75l7.75-4.25v-9L12 3.25Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M4.25 7.5 12 11.75l7.75-4.25M12 11.75v9"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function AppSwitcher() {
  const [open, setOpen] = useState(false);
  const envAssetsUrl = import.meta.env.VITE_NIDUS_ASSETS_URL as string | undefined;
  const localFallback =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "http://localhost:43123/dashboard"
      : undefined;
  const apps = getSuiteApps(envAssetsUrl ?? localFallback);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Switch Nidus app"
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
      >
        <LayoutGrid className="h-4 w-4" />
      </button>

      {open ? (
        <div className="absolute left-0 top-11 z-50 w-72 rounded-2xl border border-zinc-800 bg-zinc-900 p-3 shadow-xl">
          <div className="mb-2 px-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Nidus
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {apps.map((app) => {
              const active = isCurrentApp(app.id);
              const label = app.id === "assets" ? "Assets" : "Folio";
              return (
                <a
                  key={app.id}
                  href={active ? "/" : app.url}
                  title={app.description}
                  className={`flex flex-col items-center gap-1.5 rounded-xl px-2 py-2.5 text-center transition ${
                    active
                      ? "bg-zinc-800 text-white ring-1 ring-zinc-700"
                      : "text-zinc-200 hover:bg-zinc-800/70 hover:text-white"
                  }`}
                >
                  <SuiteAppLogo id={app.id} />
                  <span className="w-full truncate text-xs font-medium">{label}</span>
                </a>
              );
            })}
          </div>
          <div className="mt-2.5 border-t border-zinc-800 pt-2.5">
            <a
              href={
                (import.meta.env.VITE_NIDUS_PLATFORM_URL as string | undefined) ??
                (import.meta.env.DEV ? "http://localhost:43125/launchpad" : "https://nidus.sh/launchpad")
              }
              className="flex w-full items-center justify-center rounded-lg bg-zinc-800 px-2.5 py-1.5 text-xs font-medium text-zinc-100 transition hover:bg-zinc-700"
            >
              Open Launchpad →
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function RootLayout() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-zinc-950 text-zinc-100">
        <header className="border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
            <div className="flex items-center gap-3">
              <AppSwitcher />
              <div className="flex items-center gap-2 font-semibold tracking-tight">
                <FileText className="h-5 w-5 text-red-400" />
                <span>{APP_NAME}</span>
              </div>
            </div>
            <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-xs text-zinc-400">
              Scaffold
            </span>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-12">
          <Outlet />
        </main>
        <Scripts />
      </body>
    </html>
  );
}
