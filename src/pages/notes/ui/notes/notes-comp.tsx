import { useEffect, useRef, useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useSearch } from "@tanstack/react-router";
import { offsetNotesQueryOptions, type Note } from "../../../../entities/notes";
import { sortNotes } from "../../lib/sort-notes";
import { getCategoryColor } from "../../../../entities/notes";
import { useTogglePin } from "../../../../features/toggle-pin";
import { useDeleteNote } from "../../../../features/delete-note";
import { useEditNote } from "../../../../features/edit-note";

function NoteCard({ note }: { note: Note }) {
  const categoryColor = getCategoryColor(note.category);
  const [open, setOpen] = useState(false);
  const [renameOpen, setRenameOpen] = useState(false);
  const [rename, setRename] = useState(note.title);
  const ref = useRef<HTMLDivElement>(null);
  const pin = useTogglePin();
  const remove = useDeleteNote();
  const edit = useEditNote();
  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent) {
        if (event.key === "Escape") setOpen(false);
        if (event.key.toLowerCase() === "p") void pin.mutateAsync(note.id);
        if (
          event.key.toLowerCase() === "d" &&
          window.confirm("Delete this note?")
        )
          void remove.mutateAsync(note.id);
      }
      if (
        event instanceof MouseEvent &&
        ref.current &&
        !ref.current.contains(event.target as Node)
      )
        setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open, note.id, pin, remove]);
  const saveRename = async () => {
    if (!rename.trim()) return;
    await edit.mutateAsync({
      noteId: note.id,
      noteChanges: {
        title: rename.trim(),
        category: note.category,
        content: note.content,
      },
    });
    setRenameOpen(false);
    setOpen(false);
  };
  return <div></div>;
}

function NotesComp() {
  const { pagination, filter } = useSearch({ from: "/_authenticated/notes" });
  const { data } = useSuspenseQuery(
    offsetNotesQueryOptions(pagination, filter),
  );
  const { pinned, unpinned } = sortNotes(data.items, filter);
  const notes = [...pinned, ...unpinned];
  const title = filter.category || "All notes";

  return <section></section>;
}

export default NotesComp;
