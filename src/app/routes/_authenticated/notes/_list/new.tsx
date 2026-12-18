import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/notes/_list/new")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
        Hello "/_authenticated/notes/_list/new"!
      </div>
    </div>
  );
}
