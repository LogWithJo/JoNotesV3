import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  return (
    <>
      <div>landing</div>
      <Link to="/notes">go to notes</Link>
    </>
  );
}
