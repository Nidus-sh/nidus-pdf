import { createFileRoute } from "@tanstack/react-router";
import { FileUp, PenTool, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Nidus Folio
        </h1>
        <p className="max-w-2xl text-zinc-400">
          Hollow workspace ready for PDF viewing, editing, redaction, OCR, and
          signing—built on the same TanStack Start, Cloudflare Workers, Convex,
          Electron, and Expo stack as Nidus Assets.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
          <FileUp className="h-5 w-5 text-zinc-300" />
          <h2 className="mt-3 font-medium text-white">Open &amp; Organize</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Merge, split, reorder pages, and open files directly from Nidus Assets.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
          <PenTool className="h-5 w-5 text-zinc-300" />
          <h2 className="mt-3 font-medium text-white">Edit &amp; Sign</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Annotate, fill forms, and request signatures with two-way sync back to Nidus.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5">
          <ShieldCheck className="h-5 w-5 text-zinc-300" />
          <h2 className="mt-3 font-medium text-white">Redact &amp; Protect</h2>
          <p className="mt-1 text-sm text-zinc-400">
            True content redaction, metadata scrubbing, and permissions.
          </p>
        </div>
      </div>
    </section>
  );
}
