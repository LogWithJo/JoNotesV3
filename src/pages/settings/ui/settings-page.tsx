import { useNavigate } from "@tanstack/react-router";
import { Route as authenticatedRoute } from "../../../app/routes/_authenticated";
import { useLogout } from "../../../features/user-logout";
import { ThemeRadioGroup } from "./radio-theme";
import { useState } from "react";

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

  return (
    <div>
      {logoutError && <p role="alert">{logoutError}</p>}
      <div>Settings</div>
      <div>
        <div>profile</div>
        <div>{user.user.avatar}</div>
        <div>{user.user.name && user.user.name}</div>
        <div>{user.user.email}</div>
        <div>{user.user.createdAt}</div>
      </div>
      <div>
        <ThemeRadioGroup />
      </div>
      <div>
        <button type="button" onClick={handleLogout} disabled={isPending}>
          {isPending ? "Logging out..." : "logout"}
        </button>
      </div>
    </div>
  );
}

export default SettingsPage;
