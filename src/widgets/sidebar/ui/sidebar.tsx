import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { allNotesQueryOptions, getCategoryCounts } from "../../../entities/notes";
import { Route as authenticatedRoute } from "../../../app/routes/_authenticated";
import { useLogout } from "../../../features/user-logout";
import { Avatar } from "../../../shared/ui/avatar";
import { cn } from "../../../shared/lib/utils";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel } from "./sidebar-primitives";

const Icon = ({ children }: { children: string }) => <span aria-hidden="true" className="text-lg leading-none">{children}</span>;

function getInitials(name: string | null, email: string) {
  const source = name?.trim() || email;
  return source.split(/[\s@]+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
}

function SidebarNav() {
  const locationSearch = useRouterState({ select: (state) => state.location.search });
  const search = locationSearch as { pagination?: { page: number; limit: number }; filter?: { category?: string; search?: string; sort: "newest" | "oldest" | "az" | "za" } };
  const pagination = search.pagination ?? { page: 1, limit: 10 };
  const filter = search.filter ?? { category: undefined, search: undefined, sort: "newest" as const };
  const { data: notes } = useSuspenseQuery(allNotesQueryOptions());
  const { user } = authenticatedRoute.useRouteContext();
  const categories = getCategoryCounts(notes);
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useLogout();
  const [menuOpen, setMenuOpen] = useState(false);
  const name = user.user.name || user.user.email;
  const activeCategory = filter.category;

  const changeCategory = (category?: string) => {
    void navigate({ to: "/notes", search: { pagination: { ...pagination, page: 1 }, filter: { ...filter, category } } });
  };

  const signOut = async () => {
    await mutateAsync();
    await navigate({ to: "/login" });
  };

  return <>
    <Sidebar>
      <div className="flex items-center gap-3 px-5 py-5 text-lg font-semibold text-[#1A2133]"><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#3249D6] text-white">◧</span><span className="sidebar-label">Notes</span></div>
      <SidebarContent>
        <SidebarGroup className="pb-5"><Link to="/notes/new" className="flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#3249D6] px-3 text-sm font-semibold text-white hover:bg-[#2639B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3249D6]"><Icon>＋</Icon><span className="sidebar-label">New note</span></Link></SidebarGroup>
        <SidebarGroup><Link to="/notes" search={{ pagination: { ...pagination, page: 1 }, filter: { ...filter, category: undefined } }} className={cn("sidebar-nav-item", !activeCategory && "sidebar-nav-item-active")}><Icon>▤</Icon><span className="sidebar-label">All notes</span><span className="sidebar-count">{notes.length}</span></Link></SidebarGroup>
        <SidebarGroup className="mt-6 flex-1 overflow-y-auto"><SidebarGroupLabel>Categories</SidebarGroupLabel><div className="space-y-1">{categories.map(({ category, count }) => <button key={category} type="button" onClick={() => changeCategory(category)} className={cn("sidebar-nav-item w-full", activeCategory?.toLowerCase() === category.toLowerCase() && "sidebar-nav-item-active")}><span className="h-2 w-2 shrink-0 rounded-full bg-[#3249D6]" /><span className="sidebar-label truncate text-left">{category}</span><span className="sidebar-count">{count}</span></button>)}</div></SidebarGroup>
        <div className="relative border-t border-[#D8DEE9] p-3"><button type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3249D6]"><Avatar src={user.user.avatar} alt={name} initials={getInitials(user.user.name, user.user.email)} /><span className="sidebar-label min-w-0 flex-1"><strong className="block truncate text-sm text-[#1A2133]">{name}</strong><small className="block truncate text-xs text-[#5A6479]">{user.user.email}</small></span></button>{menuOpen && <div className="absolute bottom-20 left-3 right-3 z-20 rounded-lg border border-[#D8DEE9] bg-white p-1 shadow-lg"><Link to="/settings" className="block rounded-md px-3 py-2 text-sm hover:bg-[#F4F6FA]">Settings</Link><button type="button" disabled={isPending} onClick={() => void signOut()} className="w-full rounded-md px-3 py-2 text-left text-sm text-[#C23A3A] hover:bg-[#FBE7E7] disabled:opacity-50">{isPending ? "Signing out…" : "Sign out"}</button></div>}</div>
      </SidebarContent>
    </Sidebar>
    <MobileNavigation name={name} avatar={user.user.avatar} initials={getInitials(user.user.name, user.user.email)} />
  </>;
}

function MobileNavigation({ name, avatar, initials }: { name: string; avatar: string | null; initials: string }) {
  return <><header className="mobile-topbar"><span className="font-semibold text-[#1A2133]">Notes</span><Avatar src={avatar} alt={name} initials={initials} className="h-9 w-9" /></header><nav className="mobile-bottomnav" aria-label="Primary navigation"><Link to="/notes" className="mobile-nav-item"><Icon>▤</Icon><span>Notes</span></Link><Link to="/notes/new" className="mobile-new-button"><Icon>＋</Icon></Link><Link to="/settings" className="mobile-nav-item"><Icon>⚙</Icon><span>Settings</span></Link></nav></>;
}

export default SidebarNav;
