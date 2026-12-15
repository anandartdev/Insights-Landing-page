import Image from "next/image";

/**
 * Client logos are square profile images (mostly on white), so they sit in a
 * square tile. Grayscale 60% by default, full colour on hover of the parent
 * `.group` (and on focus-within for keyboard users).
 */
export function ClientLogo({ src, name, size = 56, className = "" }: { src: string; name: string; size?: number; className?: string }) {
  return (
    <Image
      src={src}
      alt={name}
      width={size}
      height={size}
      loading="lazy"
      draggable={false}
      style={{ width: size, height: size }}
      className={
        "shrink-0 object-cover opacity-60 grayscale transition-[filter,opacity] duration-200 ease-out-expo " +
        "group-hover:opacity-100 group-hover:grayscale-0 group-focus-within:opacity-100 group-focus-within:grayscale-0 " +
        className
      }
    />
  );
}
