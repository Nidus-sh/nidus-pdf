import { APP_ID, NIDUS_SUITE_APPS, type NidusSuiteApp } from "@nidus-pdf/shared";

export function getSuiteApps(assetsUrlOverride?: string): NidusSuiteApp[] {
  return NIDUS_SUITE_APPS.map((app) =>
    app.id === "assets" && assetsUrlOverride
      ? { ...app, url: assetsUrlOverride }
      : app,
  );
}

export function isCurrentApp(appId: NidusSuiteApp["id"]): boolean {
  return appId === APP_ID;
}
