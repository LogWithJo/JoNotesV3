import { Link } from "@tanstack/react-router";
import type { Note } from "../../../entities/notes";

export const renderNote = (note: Note) => (
  <Link to="/notes/$id" params={{ id: note.id.toString() }} key={note.id}>
    <h3>
      {note.title} {note.isPin && "📌"}
    </h3>
    <span>{note.category}</span>
    <p>{note.content}</p>
    <small>
      Created: {note.createdAt.toLocaleDateString()} | Updated:{" "}
      {note.updatedAt.toLocaleDateString()}
    </small>
  </Link>
);
