import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addNote } from './add-note.api';
import { notesKeys } from '../../../entities/notes';

export const useAddNote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: notesKeys.lists() });
    },
    mutationFn: addNote,
    onSettled: (createdNote) => {
      queryClient.invalidateQueries({ queryKey: notesKeys.lists() });
      if (!createdNote?.id) return;
      queryClient.invalidateQueries({ queryKey: notesKeys.detail(createdNote.id) });
    },
  });
};
