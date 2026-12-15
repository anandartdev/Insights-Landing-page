import type { ReactNode } from "react";
import { RevealText } from "@/components/motion/RevealText";

export type MarkedText = { before: string; mark: string; after: string };

/** Renders a headline with exactly one accent-marked word. */
export function Marked({ text }: { text: MarkedText }) {
  // Glue punctuation that directly follows the mark ("GROWTH.", "signature?")
  // to it, so the line can never break between them.
  // Single-word marks only: a multi-word mark must stay free to wrap on phones.
  const m = /\s/.test(text.mark) ? null : /^[.,!?:;]+/.exec(text.after);
  const glued = m ? m[0] : "";
  return (
    <>
      {text.before}
      <span className="whitespace-nowrap">
        <mark className="accent-mark">{text.mark}</mark>
        {glued}
      </span>
      {text.after.slice(glued.length)}
    </>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={"t-eyebrow " + className}>[ {children} ]</p>;
}

/** Eyebrow + H2. `id` feeds the section's aria-labelledby. */
export function SectionHead({
  id,
  eyebrow,
  title,
  className = "",
  children,
}: {
  id: string;
  eyebrow: string;
  title: string | MarkedText;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <header className={"mb-12 md:mb-16 " + className}>
      <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
      <RevealText as="h2" id={id} className="t-h2 max-w-[18ch]">
        {typeof title === "string" ? title : <Marked text={title} />}
      </RevealText>
      {children}
    </header>
  );
}
