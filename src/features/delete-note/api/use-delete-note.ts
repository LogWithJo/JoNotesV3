import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  mapNotesCache,
  notesKeys,
  type Note,
} from '../../../entities/notes';
import { deleteNote } from './delete-note.api';

export const useDeleteNote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    onMutate: async (noteId) => {
      await queryClient.cancelQueries({ queryKey: notesKeys.lists() });
      const cachedQueries: [readonly unknown[], unknown][] = queryClient.getQueriesData({
        queryKey: notesKeys.lists(),
      });
      const snapshots: [readonly unknown[], unknown][] = [];
      const removeNote: (items: Note[]) => Note[] = (items) =>
        items.filter((note) => note.id !== noteId);
      for (const cachedQuery of cachedQueries) {
        const { mappedCache, snapshot } = mapNotesCache(
          noteId,
          cachedQuery,
          removeNote,
        );

        if (snapshot) {
          snapshots.push(snapshot);
          queryClient.setQueryData(cachedQuery[0], mappedCache);
        }
      }
      return { snapshots };
    },
    mutationFn: deleteNote,
    onError: (_error, _var, context) => {
      if (!context?.snapshots) return;
      context?.snapshots.forEach((snapshot) => {
        if (!snapshot) return;
        queryClient.setQueryData(snapshot[0], snapshot[1]);
      });
    },
    onSuccess: (_, noteId) => {
      queryClient.invalidateQueries({ queryKey: notesKeys.lists() });
      queryClient.removeQueries({ queryKey: notesKeys.detail(noteId) });
    },
  });
};
