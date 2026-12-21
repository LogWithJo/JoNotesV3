import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { getMeOptions } from "../../entities/user";
import { Sidebar } from "../../widgets/sidebar";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ context }) => {
    try {
      const user = await context.queryClient.ensureQueryData(getMeOptions());

      return { user };
    } catch {
      throw redirect({ to: "/login" });
    }
  },

  component: () => (
    <div>
      <Sidebar />
      <main>
        <Outlet />
      </main>
    </div>
  ),
});
