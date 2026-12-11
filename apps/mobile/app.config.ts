import type { ExpoConfig } from "expo/config";

const devBuild = process.env.NIDUS_DEV_BACKENDS === "1";

const config: ExpoConfig = {
  name: "Nidus Folio",
  slug: "nidus-folio",
  owner: "nidus-it",
  scheme: "nidus-folio",
  version: "0.1.0",
  orientation: "default",
  userInterfaceStyle: "automatic",
  backgroundColor: "#09090b",
  ios: {
    bundleIdentifier: devBuild ? "sh.nidus.folio.devbuild" : "sh.nidus.folio.prod",
    buildNumber: "1",
    supportsTablet: true,
    ...(process.env.APPLE_TEAM_ID ? { appleTeamId: process.env.APPLE_TEAM_ID } : {}),
    associatedDomains: ["webcredentials:nidus.sh", "applinks:folio.nidus.sh"],
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
    },
  },
  android: {
    package: devBuild ? "sh.nidus.pdf.devbuild" : "sh.nidus.pdf",
    versionCode: 1,
  },
  plugins: ["expo-router", "expo-secure-store", "expo-web-browser"],
  experiments: { typedRoutes: true },
  extra: {
    devBackends: devBuild,
  },
};

export default config;
