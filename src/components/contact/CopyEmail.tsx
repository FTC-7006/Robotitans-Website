"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    timer.current = window.setTimeout(() => setState("idle"), 2200);
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-12 items-center gap-2 rounded-full border border-brand/40 px-5 font-semibold text-[0.9375rem] font-medium text-brand transition-colors hover:border-brand hover:bg-surface-raised"
      >
        <Icon name={state === "copied" ? "check" : "copy"} size={16} />
        {state === "copied" ? "Copied" : "Copy email"}
      </button>
      <span role="status" className="sr-only">
        {state === "copied" ? "Email address copied" : state === "failed" ? "Copy failed. Select the address to copy it." : ""}
      </span>
      {state === "failed" ? <span className="text-[0.9375rem] text-ink-muted">Copy failed: select the address above.</span> : null}
    </>
  );
}
