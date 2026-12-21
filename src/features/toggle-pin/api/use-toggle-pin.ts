import { useQueryClient, useMutation } from "@tanstack/react-query";
import {
  type NoteId,
  notesKeys,
  type OffsetNotes,
} from "../../../entities/notes";
import { togglePin } from "./toggle-pin.api";

export const useTogglePin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (noteId: NoteId) => togglePin(noteId),

    onMutate: async (noteId) => {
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
            items: old.items.map((note) =>
              note.id === noteId ? { ...note, isPin: !note.isPin } : note,
            ),
          };
        },
      );

      return { snapshots };
    },

    onError: (_error, _noteId, context) => {
      context?.snapshots.forEach(([queryKey, previousData]) => {
        queryClient.setQueryData(queryKey, previousData);
      });
    },

    onSettled: (_data, _error, noteId) => {
      queryClient.invalidateQueries({ queryKey: notesKeys.lists() });
      queryClient.invalidateQueries({ queryKey: notesKeys.detail(noteId) });
    },
  });
};
