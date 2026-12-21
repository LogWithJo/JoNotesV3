import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useAddNote } from "../../../features/add-note";

const categories = ["Work", "Home", "Ideas"];

function NewNote() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");
  const [content, setContent] = useState("");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [requestError, setRequestError] = useState("");
  const addNote = useAddNote();
  const closeModal = useCallback(() => navigate({ to: "/notes" }), [navigate]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (categoryOpen) setCategoryOpen(false);
      else closeModal();
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [categoryOpen, closeModal]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);

    if (!title.trim() || !category.trim()) return;

    try {
      const createdNote = await addNote.mutateAsync({
        title: title.trim(),
        category: category.trim(),
        content: content.trim(),
      });

      await navigate({
        to: "/notes/$id",
        params: { id: createdNote.id.toString() },
      });
    } catch {
      setRequestError("Could not create the note. Please try again.");
    }
  };

  return <div></div>;
}

export default NewNote;
