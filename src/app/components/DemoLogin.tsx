import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Project } from "@/content";

function CopyButton({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Copying can be blocked. The text can still be selected by hand.
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy demo ${label.toLowerCase()}`}
        className="rounded-md border border-border p-2 text-muted transition-colors hover:border-highlight hover:text-foreground"
      >
        {copied ? <Check size={16} aria-hidden="true" className="text-accent" /> : <Copy size={16} aria-hidden="true" />}
      </button>
      <span role="status" className="sr-only">
        {copied ? `${label} copied` : ""}
      </span>
    </>
  );
}

export function DemoLogin({ demo }: { demo: NonNullable<Project["demo"]> }) {
  const rows = [
    { label: "Email", value: demo.email },
    { label: "Password", value: demo.password },
  ];
  return (
    <div className="w-full max-w-[28rem] rounded-xl border border-border bg-surface p-4">
      <p className="font-medium">Try it with the demo login</p>
      <dl className="mt-2">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex items-center gap-2 py-1 sm:gap-3">
            <dt className="w-16 sm:w-[4.75rem] shrink-0 text-sm text-muted">{label}</dt>
            <dd className="flex min-w-0 flex-1 items-center justify-between gap-2">
              <span className="min-w-0 select-all break-all font-mono text-[0.8125rem] sm:text-sm">{value}</span>
              <CopyButton label={label} value={value} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-sm text-muted">{demo.note}</p>
    </div>
  );
}
