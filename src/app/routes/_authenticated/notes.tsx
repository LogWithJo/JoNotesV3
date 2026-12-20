import { createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { offsetNotesQueryOptions } from "../../../entities/notes";
import { getMeOptions } from "../../../entities/user";
import { DEFAULT_NOTES_SEARCH, notesSearchSchema } from "../../../pages/notes";
import { NotesLayout } from "../../../pages/notes";
import AccountNotFound from "../../../pages/notes/ui/account-not-found";

export const Route = createFileRoute("/_authenticated/notes")({
  beforeLoad: async ({ context }) => {
    await context.queryClient.ensureQueryData(getMeOptions());
  },
  search: {
    middlewares: [stripSearchParams(DEFAULT_NOTES_SEARCH)],
  },
  validateSearch: notesSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps: { pagination, filter } }) => {
    return context.queryClient.ensureQueryData(
      offsetNotesQueryOptions(pagination, filter),
    );
  },
  errorComponent: AccountNotFound,
  component: NotesLayout,
});
