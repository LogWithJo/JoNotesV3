import type { ButtonHTMLAttributes } from "react";
import { cn } from "../lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "ghost" | "outline"; size?: "default" | "icon" };

export function Button({ className, variant = "default", size = "default", ...props }: ButtonProps) {
  return <button className={cn("inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3249D6] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", variant === "default" && "bg-[#3249D6] text-white hover:bg-[#2639B3]", variant === "ghost" && "text-[#5A6479] hover:bg-white/70 hover:text-[#1A2133]", variant === "outline" && "border border-[#D8DEE9] bg-white text-[#1A2133] hover:bg-[#F4F6FA]", size === "icon" && "h-10 w-10 p-0", className)} {...props} />;
}
