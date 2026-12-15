"use client";

import { useEffect, useRef, useState } from "react";
import { TALK_OPEN_EVENT, track } from "@/lib/track";
import { LeadForm } from "./LeadForm";

/**
 * Slide-in "Let's Talk" panel (Name + Phone).
 * A modal <dialog>: the browser traps focus, makes the page inert and closes
 * on Esc. We return focus to the button that opened it.
 */
export function TalkPanel() {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  // Remount the form each time so a finished submission doesn't linger.
  const [session, setSession] = useState(0);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const onOpen = (e: Event) => {
      opener.current = document.activeElement as HTMLElement | null;
      setSession((s) => s + 1);
      dialog.showModal();
      track("proposal_open", { from: (e as CustomEvent<{ from: string }>).detail?.from });
    };
    const onClose = () => opener.current?.focus();

    window.addEventListener(TALK_OPEN_EVENT, onOpen);
    dialog.addEventListener("close", onClose);
    return () => {
      window.removeEventListener(TALK_OPEN_EVENT, onOpen);
      dialog.removeEventListener("close", onClose);
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="talk-h"
      // Click on the backdrop (the dialog box itself, outside the inner panel) closes it
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="talk-panel"
    >
      <div className="flex h-full flex-col overflow-y-auto border-l border-hairline bg-ink-2 p-6 pb-[max(24px,env(safe-area-inset-bottom))] md:p-12">
        <div className="mb-8 flex items-start justify-between gap-6">
          <div>
            <p className="t-eyebrow mb-4">[ Get proposal ]</p>
            <h2 id="talk-h" className="font-display text-[40px] font-bold leading-none tracking-[-0.03em]">
              Let&apos;s talk.
            </h2>
            <p className="t-body mt-4 text-muted-5">Leave your number and one of the founders will call you.</p>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close"
            className="flex size-11 shrink-0 items-center justify-center rounded-pill border border-hairline-strong text-paper transition-colors duration-200 hover:border-paper hover:bg-paper/5"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        {session > 0 && <LeadForm key={session} variant="panel" idPrefix="talk" autoFocus />}
      </div>
    </dialog>
  );
}
