import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useSearch } from "@tanstack/react-router";
import { offsetNotesQueryOptions } from "../../../entities/notes";
import { getCategoryCounts } from "../../../entities/notes/lib/get-unique-categories";
import { Route as authenticatedRoute } from "../../../app/routes/_authenticated";

function SideBar() {
  const { pagination, filter } = useSearch({ from: "/_authenticated/notes" });
  const { data } = useSuspenseQuery(
    offsetNotesQueryOptions(pagination, filter),
  );
  const { user } = authenticatedRoute.useRouteContext();
  const categories = getCategoryCounts(data.items);
  return (
    <>
      <Link to="/notes/new">new Notes</Link>
      <Link to="/notes">All Notes</Link>
      {categories.map((category) => (
        <Link to="/notes" search={{ filter: { category: category.category } }}>
          {category.category}: {category.count}
        </Link>
      ))}
      <Link to="/settings">
        {user.user.name !== null ? (
          <div>
            {user.user.name?.slice(0, 2)}
            {user.user.name}
          </div>
        ) : (
          ""
        )}
        {user.user.email}{" "}
      </Link>
    </>
  );
}

export default SideBar;
