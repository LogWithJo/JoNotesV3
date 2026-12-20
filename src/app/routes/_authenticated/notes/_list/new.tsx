import { createFileRoute } from "@tanstack/react-router";
import NewNote from "../../../../../pages/new-note/ui/new-note-modal";

export const Route = createFileRoute("/_authenticated/notes/_list/new")({
  component: NewNote,
});
