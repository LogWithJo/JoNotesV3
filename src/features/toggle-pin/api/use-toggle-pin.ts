import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notesKeys, type Note, type NoteId } from '../../../entities/notes';
import { togglePin } from './toggle-pin.api';
import { mapNotesCache } from '../../../entities/notes/api/map-notes-cache';

export const useTogglePin = () => {
  const qc = useQueryClient();
  return useMutation({
    onMutate: async (noteId) => {
      await qc.cancelQueries({ queryKey: notesKeys.lists() });
      const oldData: [readonly unknown[], unknown][] = qc.getQueriesData({
        queryKey: notesKeys.lists(),
      });
      const snapshots: [readonly unknown[], unknown][] = [];
      const togglePin: (items: Note[]) => Note[] = (items) =>
        items.map((note) =>
          note.id === noteId ? { ...note, isPin: !note.isPin } : note,
        );

      for (const entry of oldData) {
        const { data, snapshot } = mapNotesCache(noteId, entry, togglePin);

        if (snapshot) {
          snapshots.push(snapshot);
          qc.setQueryData(entry[0], data);
        }
      }
      return { snapshots };
    },
    mutationFn: (noteId: NoteId) => togglePin(noteId),
    onError: (_err, _var, context) => {
      if (!context?.snapshots) return;
      context?.snapshots.forEach(([queryKey, previousData]) => {
        qc.setQueryData(queryKey, previousData);
      });
    },
    onSuccess: (_, noteId) => {
      qc.invalidateQueries({ queryKey: notesKeys.lists() });
      qc.invalidateQueries({
        queryKey: notesKeys.detail(noteId),
      });
    },
  });
};
