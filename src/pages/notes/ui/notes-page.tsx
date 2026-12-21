import NotesSearchBar from "./header/notes-search-bar";
import Pagination from "./pagination/pagination";
import FilterSlice from "./header/filter-slice";
import NotesComp from "./notes/notes-comp";

function NotesPage() {
  return (
    <div>
      <div>
        <NotesSearchBar />
        <FilterSlice />
      </div>
      <NotesComp />
      <Pagination />
    </div>
  );
}

export default NotesPage;
