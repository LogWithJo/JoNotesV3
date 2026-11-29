import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  mapNotesCache,
  notesKeys,
  type Note,
  type NoteId,
} from '../../../entities/notes';
import { togglePin } from './toggle-pin.api';

export const useTogglePin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    onMutate: async (noteId) => {
      await queryClient.cancelQueries({ queryKey: notesKeys.lists() });
      const cachedQueries: [readonly unknown[], unknown][] = queryClient.getQueriesData({
        queryKey: notesKeys.lists(),
      });
      const snapshots: [readonly unknown[], unknown][] = [];
      const toggleNotePin: (items: Note[]) => Note[] = (items) =>
        items.map((note) =>
          note.id === noteId ? { ...note, isPin: !note.isPin } : note,
        );

      for (const cachedQuery of cachedQueries) {
        const { mappedCache, snapshot } = mapNotesCache(
          noteId,
          cachedQuery,
          toggleNotePin,
        );

        if (snapshot) {
          snapshots.push(snapshot);
          queryClient.setQueryData(cachedQuery[0], mappedCache);
        }
      }
      return { snapshots };
    },
    mutationFn: (noteId: NoteId) => togglePin(noteId),
    onError: (_err, _var, context) => {
      if (!context?.snapshots) return;
      context?.snapshots.forEach(([queryKey, previousData]) => {
        queryClient.setQueryData(queryKey, previousData);
      });
    },
    onSuccess: (_, noteId) => {
      queryClient.invalidateQueries({ queryKey: notesKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: notesKeys.detail(noteId),
      });
    },
  });
};
