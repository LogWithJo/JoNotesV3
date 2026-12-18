import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useSearch } from "@tanstack/react-router";
import { offsetNotesQueryOptions } from "../../../../entities/notes";
import { renderNote } from "../../lib/render-note";
import { sortNotes } from "../../lib/sort-notes";

function NotesComp() {
  const { pagination, filter } = useSearch({ from: "/_authenticated/notes" });
  const { data } = useSuspenseQuery(
    offsetNotesQueryOptions(pagination, filter),
  );
  const { pinned, unpinned } = sortNotes(data.items, filter);
  return (
    <>
      <div>
        <div>all notes</div>
        <div>{data.items.length} notes</div>
        <Link to="/notes/new">new note</Link>
      </div>
      <div>
        {pinned.length > 0 && (
          <section>
            <h2>Pinned</h2>
            {pinned.map(renderNote)}
          </section>
        )}

        {unpinned.length > 0 && (
          <section>
            {pinned.length > 0 && <h2>Others</h2>}
            {unpinned.map(renderNote)}
          </section>
        )}
      </div>
    </>
  );
}

export default NotesComp;
