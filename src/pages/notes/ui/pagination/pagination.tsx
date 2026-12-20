import { LimitSelect } from "./limit-select";
import PaginationControls from "./pagination-controls";

function Pagination() {
  return (
    <div className="notes-pagination"><LimitSelect /><PaginationControls /></div>
  );
}

export default Pagination;
