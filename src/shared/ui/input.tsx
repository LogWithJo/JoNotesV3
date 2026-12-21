import type { InputHTMLAttributes } from "react";
import { cn } from "../lib/utils";

export function Input({
  className,
  type = "text",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-md border border-[#D8DEE9] bg-white px-3 py-2 text-sm text-[#1A2133] shadow-sm outline-none transition-colors placeholder:text-[#8A94A8] focus-visible:border-[#3249D6] focus-visible:ring-2 focus-visible:ring-[#E4E8FB] disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
