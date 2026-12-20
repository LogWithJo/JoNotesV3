import { createFileRoute } from "@tanstack/react-router";
import { NewNote } from "../../../../../pages/new-note";

export const Route = createFileRoute("/_authenticated/notes/_list/new")({
  component: NewNote,
});
