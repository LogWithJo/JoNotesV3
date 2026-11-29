import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addNote } from './add-note.api';
import { notesKeys } from '../../../entities/notes';

export const useAddNote = () => {
  const qc = useQueryClient();
  return useMutation({
    onMutate: async () => {
      await qc.cancelQueries({ queryKey: notesKeys.lists() });
    },
    mutationFn: addNote,
    onSettled: (data) => {
      qc.invalidateQueries({ queryKey: notesKeys.lists() });
      if (!data?.id) return;
      qc.invalidateQueries({ queryKey: notesKeys.detail(data.id) });
    },
  });
};
