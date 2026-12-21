import type { ReactNode } from "react";
import { cn } from "../../../shared/lib/utils";

export function Sidebar({ children, className }: { children: ReactNode; className?: string }) { return <aside className={cn("sidebar-shell", className)}>{children}</aside>; }
export function SidebarContent({ children }: { children: ReactNode }) { return <div className="flex min-h-0 flex-1 flex-col">{children}</div>; }
export function SidebarGroup({ children, className }: { children: ReactNode; className?: string }) { return <section className={cn("px-3", className)}>{children}</section>; }
export function SidebarGroupLabel({ children }: { children: ReactNode }) { return <h2 className="mb-2 px-2 text-xs font-semibold text-[#5A6479]">{children}</h2>; }
