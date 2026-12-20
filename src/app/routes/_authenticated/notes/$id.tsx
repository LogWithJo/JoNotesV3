import { createFileRoute } from "@tanstack/react-router";
import DetailNotePage from "../../../../pages/detail-note/ui/detail-page";
import { getNoteOptions } from "../../../../features/get-note";

export const Route = createFileRoute("/_authenticated/notes/$id")({
  loader: ({ context, params }) => {
    return context.queryClient.ensureQueryData(
      getNoteOptions(Number(params.id)),
    );
  },
  component: DetailNotePage,
});
