import Image from "next/image";
import { MEDIA } from "@/lib/media";

/** Insights Marketers wordmark. Falls back to text until the file is in /public. */
export function Logo({ className = "h-8" }: { className?: string }) {
  if (!MEDIA.logo.ready) {
    return (
      <span className="text-[17px] font-bold tracking-[-0.02em]">
        Insights<span className="font-normal text-muted-4">&nbsp;Marketers</span>
      </span>
    );
  }
  return (
    <Image
      src={MEDIA.logo.src}
      alt="Insights Marketers"
      width={MEDIA.logo.width}
      height={MEDIA.logo.height}
      className={"w-auto " + className}
      priority
    />
  );
}
