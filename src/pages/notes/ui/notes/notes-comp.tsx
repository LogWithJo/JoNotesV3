import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useSearch } from "@tanstack/react-router";
import { offsetNotesQueryOptions } from "../../../../entities/notes";
import { sortNotes } from "../../lib/sort-notes";

function NoteCard({ note }: { note: { id: number; title: string; category: string; content: string; isPin: boolean; updatedAt: Date } }) {
  return <Link to="/notes/$id" params={{ id: note.id.toString() }} className="note-card group"><div className="mb-3 flex items-start justify-between gap-3"><span className="note-category">{note.category}</span>{note.isPin && <span className="text-[#A86400]" title="Pinned">◆</span>}</div><h3 className="note-card-title group-hover:text-[#3249D6]">{note.title}</h3><p className="note-card-excerpt">{note.content || "No content yet."}</p><div className="mt-auto pt-4 text-xs text-[#5A6479]">Updated {note.updatedAt.toLocaleDateString()}</div></Link>;
}

function NotesComp() {
  const { pagination, filter } = useSearch({ from: "/_authenticated/notes" });
  const { data } = useSuspenseQuery(offsetNotesQueryOptions(pagination, filter));
  const { pinned, unpinned } = sortNotes(data.items, filter);
  const notes = [...pinned, ...unpinned];
  const title = filter.category || "All notes";

  return <section className="mt-8"><div className="mb-6 flex items-end justify-between gap-4"><div><h1 className="notes-title">{title}</h1><p className="mt-1 text-sm text-[#5A6479]">{data.total} {data.total === 1 ? "note" : "notes"}</p></div><Link to="/notes/new" className="hidden min-h-10 items-center rounded-lg bg-[#3249D6] px-4 text-sm font-semibold text-white hover:bg-[#2639B3] sm:inline-flex">＋ New note</Link></div>{notes.length === 0 ? <div className="rounded-xl border border-dashed border-[#B5BFD1] bg-white px-6 py-16 text-center"><div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#E9EDF4] text-xl">✎</div><h2 className="text-lg font-semibold text-[#1A2133]">{filter.search ? `No notes match “${filter.search}”` : "No notes yet"}</h2><p className="mt-2 text-sm text-[#5A6479]">{filter.search ? "Try another search or clear the filter." : "Create your first note to start building your workspace."}</p>{!filter.search && <Link to="/notes/new" className="mt-5 inline-flex min-h-10 items-center rounded-lg bg-[#3249D6] px-4 text-sm font-semibold text-white hover:bg-[#2639B3]">Create note</Link>}</div> : <>{pinned.length > 0 && <div className="mb-8"><div className="mb-3 flex items-center gap-2"><h2 className="section-label">Pinned</h2><span className="text-xs text-[#5A6479]">{pinned.length}</span></div><div className="notes-grid">{pinned.map((note) => <NoteCard key={note.id} note={note} />)}</div></div>}<div><h2 className="section-label mb-3">{pinned.length > 0 ? "Others" : "Notes"}</h2><div className="notes-grid">{unpinned.map((note) => <NoteCard key={note.id} note={note} />)}</div></div></>}</section>;
}

export default NotesComp;
