import { noteIdSchema, noteSchema, type NoteId } from '../../../entities/notes';
import { apiClient, parseWithSchema } from '../../../shared/api';

export async function togglePin(noteId: NoteId) {
  const parsedNoteId = noteIdSchema.safeParse(noteId);
  if (!parsedNoteId.success) {
    throw new Error(`Invalid note ID: ${parsedNoteId.error.message}`);
  }
  const response = await apiClient.patch(`/notes/${parsedNoteId.data}/pin`);
  return parseWithSchema(noteSchema, response.data);
}
