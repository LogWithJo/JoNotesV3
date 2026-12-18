import NotesSearchBar from "./header/notes-search-bar";
import Pagination from "./pagination/pagination";
import FilterSlice from "./header/filter-slice";
import NotesComp from "./notes/notes-comp";

function NotesPage() {
  return (
    <>
      <NotesSearchBar />
      <FilterSlice />
      <NotesComp />
      <Pagination />
    </>
  );
}

export default NotesPage;
