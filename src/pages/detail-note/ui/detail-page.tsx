import { useEffect, useState } from "react";
import { useNavigate, useParams } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { getNoteOptions } from "../../../features/get-note";
import { useEditNote } from "../../../features/edit-note";
import { useDeleteNote } from "../../../features/delete-note";

function DetailNotePage() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/_authenticated/notes/$id" });
  const noteId = Number(id);
  const noteQuery = useSuspenseQuery(getNoteOptions(noteId));
  const editNote = useEditNote();
  const deleteNote = useDeleteNote();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!noteQuery.data) return;
    setTitle(noteQuery.data.title);
    setCategory(noteQuery.data.category);
    setContent(noteQuery.data.content);
  }, [noteQuery.data]);

  const saveNote = async () => {
    setMessage("");
    try {
      await editNote.mutateAsync({
        noteId,
        noteChanges: {
          title: title.trim(),
          category: category.trim(),
          content,
        },
      });
      setMessage("Saved");
    } catch {
      setMessage("Could not save the note");
    }
  };

  const removeNote = async () => {
    setMessage("");
    try {
      await deleteNote.mutateAsync(noteId);
      await navigate({ to: "/notes" });
    } catch {
      setMessage("Could not delete the note");
    }
  };

  if (noteQuery.isLoading) return <p>Loading note...</p>;
  if (noteQuery.isError || !noteQuery.data)
    return <p>Could not load the note.</p>;

  return (
    <div>
      {/* Header */}
      <header>
        <button type="button" onClick={() => navigate({ to: "/notes" })}>
          Return to home
        </button>
        <button type="button" onClick={saveNote} disabled={editNote.isPending}>
          {editNote.isPending ? "Saving..." : "Save"}
        </button>
        <button type="button" onClick={() => setIsMenuOpen((open) => !open)}>
          Options
        </button>
        {isMenuOpen && (
          <div>
            <button
              type="button"
              onClick={removeNote}
              disabled={deleteNote.isPending}
            >
              {deleteNote.isPending ? "Deleting..." : "Delete note"}
            </button>
          </div>
        )}
        {message && <span>{message}</span>}
      </header>
      {/* Content */}
      <main>
        <label>
          Title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>
        <label>
          Content
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
          />
        </label>
      </main>
      {/* Sidbar */}
      <aside>
        <label>
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="Work">Work</option>
            <option value="Home">Home</option>
            <option value="Ideas">Ideas</option>
          </select>
        </label>
        <p>Created at: {noteQuery.data.createdAt.toLocaleString()}</p>
        <p>Edited at: {noteQuery.data.updatedAt.toLocaleString()}</p>
        <p>{noteQuery.data.isPin ? "Pinned" : "Not pinned"}</p>
      </aside>
    </div>
  );
}

export default DetailNotePage;
