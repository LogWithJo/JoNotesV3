import { cn } from "../lib/utils";

export function Avatar({ src, alt, initials, className }: { src?: string | null; alt: string; initials: string; className?: string }) {
  return src ? <img src={src} alt={alt} className={cn("h-10 w-10 rounded-full object-cover", className)} /> : <span aria-hidden="true" className={cn("inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#3249D6]/15 text-xs font-semibold text-[#3249D6]", className)}>{initials}</span>;
}
