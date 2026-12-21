import { createFileRoute } from "@tanstack/react-router";
import { getMeOptions } from "../../entities/user";

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    try {
      return await context.queryClient.ensureQueryData(getMeOptions());
    } catch {
      return null;
    }
  },
  component: LandingPage,
});

function LandingPage() {
  return <div></div>;
}
