import { createFileRoute, Link } from "@tanstack/react-router";
import { getMeOptions } from "../../entities/user";

export const Route = createFileRoute("/")({
  loader: async ({ context }) => {
    try {
      const user = void context.queryClient.ensureQueryData(getMeOptions());
      return user;
    } catch {
      return null;
    }
  },
  component: LandingPage,
});

function LandingPage() {
  const user = Route.useLoaderData();
  return (
    <>
      <div>landing</div>
      <Link to={user ? `/notes` : `/login`}>go to notes</Link>
    </>
  );
}
