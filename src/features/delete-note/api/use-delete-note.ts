import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  notesKeys,
  type Note,
  type OffsetNotes,
} from "../../../entities/notes";
import { deleteNote } from "./delete-note.api";

export const useDeleteNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteNote,

    onMutate: async (noteId: Note["id"]) => {
      await queryClient.cancelQueries({ queryKey: notesKeys.lists() });

      const snapshots = queryClient.getQueriesData<OffsetNotes>({
        queryKey: notesKeys.lists(),
      });

      queryClient.setQueriesData<OffsetNotes>(
        { queryKey: notesKeys.lists() },
        (old) => {
          if (!old || !Array.isArray(old.items)) return old;

          return {
            ...old,
            items: old.items.filter((note) => note.id !== noteId),
            total: Math.max(0, old.total - 1),
          };
        },
      );

      return { snapshots };
    },

    onError: (_error, _noteId, context) => {
      context?.snapshots.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
    },

    onSettled: (_data, _error, noteId) => {
      queryClient.invalidateQueries({ queryKey: notesKeys.lists() });
      queryClient.removeQueries({ queryKey: notesKeys.detail(noteId) });
    },
  });
};
