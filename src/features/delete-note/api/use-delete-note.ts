import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notesKeys, type Note } from "../../../entities/notes";
import { deleteNote } from "./delete-note.api";

export const useDeleteNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteNote,

    onMutate: async (noteId: Note["id"]) => {
      await queryClient.cancelQueries({ queryKey: notesKeys.lists() });

      const snapshots = queryClient.getQueriesData<Note[]>({
        queryKey: notesKeys.lists(),
      });

      queryClient.setQueriesData<Note[]>(
        { queryKey: notesKeys.lists() },
        (old) => old?.filter((note) => note.id !== noteId),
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
