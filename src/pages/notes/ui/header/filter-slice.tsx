import { useNavigate, useSearch } from "@tanstack/react-router";
import * as Select from "@radix-ui/react-select";
import type { SortOptions } from "../../../../entities/notes/model/notes.schema";

function FilterSlice() {
  const { filter } = useSearch({ from: "/_authenticated/notes" });
  const navigate = useNavigate();

  const handleValueChange = (value: SortOptions) => {
    navigate({
      to: "/notes",
      search: (prev) => ({
        ...prev,
        filter: { ...prev.filter, sort: value },
      }),
      replace: true,
    });
  };

  return (
    <Select.Root value={filter.sort} onValueChange={handleValueChange}>
      <Select.Trigger aria-label="Sort notes">
        <Select.Value placeholder="Sort by..." />
        <Select.Icon />
      </Select.Trigger>

      <Select.Portal>
        <Select.Content>
          <Select.Viewport>
            <Select.Item value="newest">
              <Select.ItemText>Newest</Select.ItemText>
            </Select.Item>
            <Select.Item value="oldest">
              <Select.ItemText>oldest</Select.ItemText>
            </Select.Item>
            <Select.Item value="az">
              <Select.ItemText>A to Z</Select.ItemText>
            </Select.Item>
            <Select.Item value="za">
              <Select.ItemText>Z to A</Select.ItemText>
            </Select.Item>
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

export default FilterSlice;
