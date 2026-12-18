import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { getMeOptions } from "../../entities/user";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async ({ context }) => {
    try {
      const user = await context.queryClient.ensureQueryData(getMeOptions());

      return { user };
    } catch {
      throw redirect({ to: "/login" });
    }
  },

  component: () => <Outlet />,
});
