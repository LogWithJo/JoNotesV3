import { createFileRoute, Outlet } from "@tanstack/react-router";
import { NotesPage } from "../../../../pages/notes";

export const Route = createFileRoute("/_authenticated/notes/_list")({
  component: () => (
    <div>
      <NotesPage />
      <Outlet />
    </div>
  ),
});
