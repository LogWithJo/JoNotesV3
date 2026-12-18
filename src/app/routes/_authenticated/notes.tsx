import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { offsetNotesQueryOptions } from "../../../entities/notes";
import { getMeOptions } from "../../../entities/user";
import {
  DEFAULT_NOTES_SEARCH,
  schema,
} from "../../../pages/notes/model/notes-search";
import NotesLayout from "../../../pages/notes/ui/notes-layout";

export const Route = createFileRoute("/_authenticated/notes")({
  beforeLoad: async ({ context }) => {
    await context.queryClient.ensureQueryData(getMeOptions());
  },
  search: {
    middlewares: [stripSearchParams(DEFAULT_NOTES_SEARCH)],
  },
  validateSearch: schema,
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps: { pagination, filter } }) => {
    return context.queryClient.ensureQueryData(
      offsetNotesQueryOptions(pagination, filter),
    );
  },
  component: () => <NotesLayout />,
});
