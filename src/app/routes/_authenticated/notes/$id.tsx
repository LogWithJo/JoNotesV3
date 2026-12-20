import { createFileRoute, redirect } from "@tanstack/react-router";
import { DetailNotePage } from "../../../../pages/detail-note";
import { getNoteOptions } from "../../../../features/get-note";
import { noteIdSchema } from "../../../../entities/notes";
import { NoteNotFound } from "../../../../shared/ui/not-found";

export const Route = createFileRoute("/_authenticated/notes/$id")({
  loader: ({ context, params }) => {
    const parsedId = noteIdSchema.safeParse(Number(params.id));

    if (!parsedId.success) {
      throw redirect({ to: "/notes" });
    }

    return context.queryClient.ensureQueryData(getNoteOptions(parsedId.data));
  },
  errorComponent: NoteNotFound,
  component: DetailNotePage,
});
