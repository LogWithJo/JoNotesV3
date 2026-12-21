import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Route as authenticatedRoute } from "../../../app/routes/_authenticated";
import { useLogout } from "../../../features/user-logout";

function SettingsPage() {
  const { user } = authenticatedRoute.useRouteContext();
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useLogout();
  const [logoutError, setLogoutError] = useState("");
  const handleLogout = async () => {
    setLogoutError("");
    try {
      await mutateAsync();
      await navigate({ to: "/login" });
    } catch {
      setLogoutError("Could not log out. Please try again.");
    }
  };
  const name = user.user.name || user.user.email;
  const initials = name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return <div></div>;
}

export default SettingsPage;
