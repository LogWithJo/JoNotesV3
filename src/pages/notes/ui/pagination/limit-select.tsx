import { useNavigate, useSearch } from "@tanstack/react-router";

export function LimitSelect() {
  const { pagination } = useSearch({ from: "/_authenticated/notes" });
  const navigate = useNavigate();
  return <label className="flex items-center gap-2 text-sm text-[#5A6479]">Per page<select className="h-9 rounded-md border border-[#D8DEE9] bg-white px-2 text-sm text-[#1A2133] outline-none focus:border-[#3249D6]" value={pagination.limit} aria-label="Notes per page" onChange={(event) => void navigate({ to: "/notes", search: (prev) => ({ ...prev, pagination: { page: 1, limit: Number(event.target.value) } }) })}><option value={10}>10</option><option value={24}>24</option><option value={48}>48</option></select></label>;

  // return (
  //   <Select.Root
  //     value={String(search.pagination.limit)}
  //     onValueChange={(value) =>
  //       navigate({
  //         to: ".",
  //         search: (prev) => ({
  //           ...prev,
  //           pagination: { ...prev.pagination, page: 1, limit: Number(value) },
  //         }),
  //       })
  //     }
  //   >
  //     <Select.Trigger aria-label="Notes per page">
  //       <Select.Value />
  //       <Select.Icon />
  //     </Select.Trigger>
  //     <Select.Portal>
  //       <Select.Content position="popper" sideOffset={4}>
  //         <Select.Viewport>
  //           {LIMITS.map((n) => (
  //             <Select.Item key={n} value={String(n)}>
  //               <Select.ItemText>{n}</Select.ItemText>
  //             </Select.Item>
  //           ))}
  //         </Select.Viewport>
  //       </Select.Content>
  //     </Select.Portal>
  //   </Select.Root>
  // );
}
