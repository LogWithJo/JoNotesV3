import { useEffect, useState } from "react";
import { useNavigate, useParams } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { getNoteOptions } from "../../../features/get-note";
import { useEditNote } from "../../../features/edit-note";
import { useDeleteNote } from "../../../features/delete-note";
import { useTogglePin } from "../../../features/toggle-pin";
import { LoadingOverlay } from "../../../shared/ui/loading-overlay";

/* The form state intentionally mirrors the asynchronously loaded note. */
/* eslint-disable react-hooks/set-state-in-effect */

function DetailNotePage() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/_authenticated/notes/$id" });
  const noteId = Number(id);
  const noteQuery = useSuspenseQuery(getNoteOptions(noteId));
  const editNote = useEditNote();
  const deleteNote = useDeleteNote();
  const togglePin = useTogglePin();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [isPinned, setIsPinned] = useState(false);
  const [message, setMessage] = useState("");
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  useEffect(() => {
    if (!isCategoryOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsCategoryOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isCategoryOpen]);

  useEffect(() => {
    if (!isDeleteConfirmOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !deleteNote.isPending)
        setIsDeleteConfirmOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isDeleteConfirmOpen, deleteNote.isPending]);

  useEffect(() => {
    if (!isSidebarOpen) return;
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent && event.key === "Escape")
        setIsSidebarOpen(false);
      if (
        event instanceof MouseEvent &&
        !(event.target as HTMLElement).closest(
          ".detail-sidebar, .detail-mobile-options",
        )
      )
        setIsSidebarOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [isSidebarOpen]);

  useEffect(() => {
    if (!noteQuery.data) return;
    setTitle(noteQuery.data.title);
    setCategory(noteQuery.data.category);
    setContent(noteQuery.data.content);
    setIsPinned(noteQuery.data.isPin);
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
      await navigate({ to: "/notes" });
    } catch {
      setMessage("Could not save the note");
    }
  };

  const removeNote = async () => {
    setMessage("");
    try {
      await deleteNote.mutateAsync(noteId);
      setIsDeleteConfirmOpen(false);
      await navigate({ to: "/notes" });
    } catch {
      setMessage("Could not delete the note");
    }
  };

  const handleTogglePin = async () => {
    if (togglePin.isPending) return;
    const previous = isPinned;
    setIsPinned(!previous);
    try {
      const updated = await togglePin.mutateAsync(noteId);
      setIsPinned(updated.isPin);
    } catch {
      setIsPinned(previous);
      setMessage("Could not update pin status");
    }
  };

  const isDirty =
    title !== noteQuery.data?.title ||
    category !== noteQuery.data?.category ||
    content !== noteQuery.data?.content;
  const returnHome = () => {
    if (
      !isDirty ||
      window.confirm("You have unsaved changes. Leave without saving?")
    )
      void navigate({ to: "/notes" });
  };

  if (noteQuery.isLoading) return <LoadingOverlay label="Loading note…" />;
  if (noteQuery.isError || !noteQuery.data)
    return <p>Could not load the note.</p>;

  return <div></div>;
}

export default DetailNotePage;
