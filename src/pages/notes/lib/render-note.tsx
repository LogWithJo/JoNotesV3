import type { Note } from "../../../entities/notes";

export const renderNote = (note: Note) => (
  <div key={note.id}>
    <h3>
      {note.title} {note.isPin && "📌"}
    </h3>
    <span>{note.category}</span>
    <p>{note.content}</p>
    <small>
      Created: {note.createdAt.toLocaleDateString()} | Updated:{" "}
      {note.updatedAt.toLocaleDateString()}
    </small>
  </div>
);
