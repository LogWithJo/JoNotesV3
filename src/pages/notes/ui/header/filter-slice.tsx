import { useNavigate, useSearch } from "@tanstack/react-router";

function FilterSlice() {
  const { filter } = useSearch({ from: "/_authenticated/notes" });
  const navigate = useNavigate();
  return <select className="h-10 rounded-lg border border-[#D8DEE9] bg-white px-3 text-sm text-[#1A2133] outline-none focus:border-[#3249D6] focus:ring-2 focus:ring-[#3249D6]/20" value={filter.sort} aria-label="Sort notes" onChange={(event) => void navigate({ to: "/notes", search: (prev) => ({ ...prev, pagination: { ...prev.pagination, page: 1 }, filter: { ...prev.filter, sort: event.target.value as typeof filter.sort } }) })}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="az">A to Z</option><option value="za">Z to A</option></select>;
  // return (
  //   <Select.Root value={filter.sort} onValueChange={handleValueChange}>
  //     <Select.Trigger aria-label="Sort notes">
  //       <Select.Value placeholder="Sort by..." />
  //       <Select.Icon />
  //     </Select.Trigger>

  //     <Select.Portal>
  //       <Select.Content>
  //         <Select.Viewport>
  //           <Select.Item value="newest">
  //             <Select.ItemText>Newest</Select.ItemText>
  //           </Select.Item>
  //           <Select.Item value="oldest">
  //             <Select.ItemText>oldest</Select.ItemText>
  //           </Select.Item>
  //           <Select.Item value="az">
  //             <Select.ItemText>A to Z</Select.ItemText>
  //           </Select.Item>
  //           <Select.Item value="za">
  //             <Select.ItemText>Z to A</Select.ItemText>
  //           </Select.Item>
  //         </Select.Viewport>
  //       </Select.Content>
  //     </Select.Portal>
  //   </Select.Root>
  // );
}

export default FilterSlice;
