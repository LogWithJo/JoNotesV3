import * as Select from "@radix-ui/react-select";
import { useNavigate, useSearch } from "@tanstack/react-router";

const LIMITS = [10, 24, 48] as const;

export function LimitSelect() {
  const search = useSearch({ from: "/_authenticated/notes" });
  const navigate = useNavigate();

  return (
    <Select.Root
      value={String(search.pagination.limit)}
      onValueChange={(value) =>
        navigate({
          to: ".",
          search: (prev) => ({
            ...prev,
            pagination: { ...prev.pagination, page: 1, limit: Number(value) },
          }),
        })
      }
    >
      <Select.Trigger aria-label="Notes per page">
        <Select.Value />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Content position="popper" sideOffset={4}>
          <Select.Viewport>
            {LIMITS.map((n) => (
              <Select.Item key={n} value={String(n)}>
                <Select.ItemText>{n}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
