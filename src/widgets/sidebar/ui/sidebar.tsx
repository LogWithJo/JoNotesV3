import { useSuspenseQuery } from "@tanstack/react-query";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  allNotesQueryOptions,
  getCategoryCounts,
} from "../../../entities/notes";
import { Route as authenticatedRoute } from "../../../app/routes/_authenticated";
import { useLogout } from "../../../features/user-logout";

const Icon = ({ children }: { children: string }) => (
  <span aria-hidden="true" className="text-lg leading-none">
    {children}
  </span>
);

function getInitials(name: string | null, email: string) {
  const source = name?.trim() || email;
  return source
    .split(/[\s@]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function SidebarNav() {
  const locationSearch = useRouterState({
    select: (state) => state.location.search,
  });
  const search = locationSearch as {
    pagination?: { page: number; limit: number };
    filter?: {
      category?: string;
      search?: string;
      sort: "newest" | "oldest" | "az" | "za";
    };
  };
  const pagination = search.pagination ?? { page: 1, limit: 10 };
  const filter = search.filter ?? {
    category: undefined,
    search: undefined,
    sort: "newest" as const,
  };
  const { data: notes } = useSuspenseQuery(allNotesQueryOptions());
  const { user } = authenticatedRoute.useRouteContext();
  const categories = getCategoryCounts(notes);
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useLogout();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const name = user.user.name || user.user.email;
  const activeCategory = filter.category;

  const changeCategory = (category?: string) => {
    void navigate({
      to: "/notes",
      search: {
        pagination: { ...pagination, page: 1 },
        filter: { ...filter, category },
      },
    });
  };

  const signOut = async () => {
    await mutateAsync();
    await navigate({ to: "/login" });
  };

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  return <></>;
}

function MobileNavigation({
  name,
  avatar,
  initials,
}: {
  name: string;
  avatar: string | null;
  initials: string;
}) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  return <></>;
}

export default SidebarNav;
