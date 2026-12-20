import { useNavigate } from "@tanstack/react-router";
import { Route as authRoute } from "../../../app/routes/_authenticated";
import { useLogout } from "../../../features/user-logout";
import { ThemeRadioGroup } from "./radio-theme";

function SettingsPage() {
  const { user } = authRoute.useRouteContext();
  const { mutate } = useLogout();
  const navigate = useNavigate();

  return (
    <div>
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
        <button
          type="button"
          onClick={() => {
            mutate();
            navigate({ to: "/login" });
          }}
        >
          logout
        </button>
      </div>
    </div>
  );
}

export default SettingsPage;
