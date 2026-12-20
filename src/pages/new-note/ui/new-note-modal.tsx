import { useState } from "react";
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

  const closeModal = () => navigate({ to: "/notes" });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);

    if (!title.trim() || !category.trim()) return;

    try {
      await addNote.mutateAsync({
        title: title.trim(),
        category: category.trim(),
        content: content.trim(),
      });

      await navigate({ to: "/notes" });
    } catch {
      setRequestError("Could not create the note. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/45 sm:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="flex h-full w-full flex-col overflow-hidden bg-white sm:h-auto sm:max-w-[640px] sm:rounded-2xl sm:border"
      >
        <header className="flex shrink-0 items-center justify-between border-b px-6 py-4">
          <h1 id="modal-title" className="text-2xl font-semibold">
            New note
          </h1>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close modal"
            className="rounded px-2 py-1 text-xl text-gray-500 hover:bg-gray-100"
          >
            ×
          </button>
        </header>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-1 flex-col justify-between overflow-y-auto"
        >
          <div className="flex flex-col gap-6 p-6">
            <label className="flex flex-col gap-2">
              <span className="font-semibold">Title</span>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Give your note a title"
                className="rounded border px-3 py-2"
                autoFocus
              />
              {submitted && !title.trim() && (
                <span role="alert" className="text-sm text-red-600">
                  Add a title.
                </span>
              )}
            </label>
            <div className="relative flex flex-col gap-2">
              <label htmlFor="note-category" className="font-semibold">
                Category
              </label>
              <div className="flex gap-2">
                <input
                  id="note-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  onFocus={() => setCategoryOpen(true)}
                  placeholder="Choose or type a category"
                  className="w-full rounded border px-3 py-2"
                  aria-expanded={categoryOpen}
                />
                <button
                  type="button"
                  onClick={() => setCategoryOpen((open) => !open)}
                  aria-label="Toggle category options"
                  className="rounded border px-3"
                >
                  ⌄
                </button>
              </div>
              {categoryOpen && (
                <ul
                  role="listbox"
                  className="absolute top-[72px] z-10 w-full rounded border bg-white p-1 shadow"
                >
                  {categories.map((option) => (
                    <li
                      key={option}
                      role="option"
                      aria-selected={category === option}
                      onMouseDown={() => {
                        setCategory(option);
                        setCategoryOpen(false);
                      }}
                      className="cursor-pointer rounded px-3 py-2 hover:bg-gray-100"
                    >
                      {option}
                    </li>
                  ))}
                </ul>
              )}
              <span className="text-sm text-gray-500">
                Type a name to create your first category.
              </span>
              {submitted && !category.trim() && (
                <span role="alert" className="text-sm text-red-600">
                  Choose or type a category.
                </span>
              )}
            </div>
            <label className="flex flex-col gap-2">
              <span className="font-semibold">Content (optional)</span>
              <textarea
                value={content}
                onChange={(event) => setContent(event.target.value)}
                rows={5}
                placeholder="Write your note…"
                className="resize-none rounded border px-3 py-3"
              />
            </label>
            {requestError && (
              <p role="alert" className="text-sm text-red-600">
                {requestError}
              </p>
            )}
          </div>
          <footer className="flex shrink-0 justify-end gap-3 border-t bg-white px-6 py-4">
            <button
              type="button"
              onClick={closeModal}
              className="rounded border px-4 py-2"
            >
              Cancel
            </button>
            <button type="submit" disabled={addNote.isPending}>
              {addNote.isPending ? "Creating…" : "Create note"}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}

export default NewNote;
