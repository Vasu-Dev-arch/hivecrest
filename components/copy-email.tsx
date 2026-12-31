"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { company } from "@/content/company";
import { ui } from "@/content/ui";

const CONFIRMATION_MS = 2000;

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), CONFIRMATION_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(company.email);
      setCopied(true);
    } catch {
      // Clipboard access can be blocked. The address next to the button stays selectable.
    }
  }

  const Icon = copied ? Check : Copy;

  return (
    <>
      <button
        type="button"
        aria-label={ui.copyEmail}
        onClick={copy}
        className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-line bg-white px-3 text-sm font-medium transition-colors hover:border-field"
      >
        <Icon aria-hidden className="size-3.5 text-accent" />
        {copied ? ui.copied : ui.copy}
      </button>
      <span role="status" className="sr-only">
        {copied && ui.copied}
      </span>
    </>
  );
}
