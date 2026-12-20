import { createFileRoute, isRedirect, redirect } from "@tanstack/react-router";
import { Login } from "../../pages/login";
import { getMeOptions } from "../../entities/user";

export const Route = createFileRoute("/login")({
  beforeLoad: async ({ context }) => {
    try {
      await context.queryClient.ensureQueryData(getMeOptions());
      throw redirect({ to: "/notes" });
    } catch (error) {
      if (isRedirect(error)) throw error;
    }
  },
  component: Login,
});
