export type NidusAppId = "assets" | "pdf";

export interface NidusSuiteApp {
  id: NidusAppId;
  name: string;
  description: string;
  url: string;
}

export const APP_ID: NidusAppId = "pdf";
export const APP_NAME = "Nidus PDF";
export const APP_DOMAIN = "pdf.nidus.sh";

export const NIDUS_SUITE_APPS: readonly NidusSuiteApp[] = [
  {
    id: "assets",
    name: "Nidus Assets",
    description: "IT asset and inventory management",
    url: "https://nidus.sh",
  },
  {
    id: "pdf",
    name: "Nidus PDF",
    description: "Create, edit, redact, and sign PDFs",
    url: "https://pdf.nidus.sh",
  },
];

export type DocumentStatus = "draft" | "ready" | "signed" | "archived";
