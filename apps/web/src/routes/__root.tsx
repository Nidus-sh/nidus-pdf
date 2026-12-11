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

function AppSwitcher() {
  const [open, setOpen] = useState(false);
  const assetsUrl = import.meta.env.VITE_NIDUS_ASSETS_URL as string | undefined;
  const apps = getSuiteApps(assetsUrl);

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
        <div className="absolute left-0 top-11 z-50 w-64 rounded-xl border border-zinc-800 bg-zinc-900 p-2 shadow-xl">
          <p className="px-2 py-1 text-xs font-medium uppercase tracking-wider text-zinc-400">
            Nidus Suite
          </p>
          <div className="mt-1 space-y-1">
            {apps.map((app) => {
              const active = isCurrentApp(app.id);
              return (
                <a
                  key={app.id}
                  href={active ? "/" : app.url}
                  className={`block rounded-lg px-3 py-2 text-sm transition ${
                    active
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-300 hover:bg-zinc-800/60 hover:text-white"
                  }`}
                >
                  <div className="font-medium">{app.name}</div>
                  <div className="text-xs text-zinc-400">{app.description}</div>
                </a>
              );
            })}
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
