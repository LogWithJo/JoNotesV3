import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notesKeys } from '../../../entities/notes';
import { deleteNote } from './delete-note.api';
import { type Note } from '../../../entities/notes/model/notes.schema';
import { mapNotesCache } from '../../../entities/notes/api/map-notes-cache';

export const useDeleteNote = () => {
  const qc = useQueryClient();
  return useMutation({
    onMutate: async (noteId) => {
      await qc.cancelQueries({ queryKey: notesKeys.lists() });
      const oldData: [readonly unknown[], unknown][] = qc.getQueriesData({
        queryKey: notesKeys.lists(),
      });
      const snapshots: [readonly unknown[], unknown][] = [];
      const deleteNote: (items: Note[]) => Note[] = (items) =>
        items.filter((note) => note.id !== noteId);
      for (const entry of oldData) {
        const { data, snapshot } = mapNotesCache(noteId, entry, deleteNote);

        if (snapshot) {
          snapshots.push(snapshot);
          qc.setQueryData(entry[0], data);
        }
      }
      return { snapshots };
    },
    mutationFn: deleteNote,
    onError: (_error, _var, context) => {
      if (!context?.snapshots) return;
      context?.snapshots.forEach((snapshot) => {
        if (!snapshot) return;
        qc.setQueryData(snapshot[0], snapshot[1]);
      });
    },
    onSuccess: (_, noteId) => {
      qc.invalidateQueries({ queryKey: notesKeys.lists() });
      qc.removeQueries({ queryKey: notesKeys.detail(noteId) });
    },
  });
};
