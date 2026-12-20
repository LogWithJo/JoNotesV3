import * as RadioGroup from "@radix-ui/react-radio-group";
import { useTheme } from "../../../shared/lib/theme/use-theme";

const THEME_OPTIONS = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;

export function ThemeRadioGroup() {
  const theme = useTheme((state) => state.theme);
  const setTheme = useTheme((state) => state.setTheme);

  return (
    <div>
      <label>Theme</label>

      <RadioGroup.Root
        value={theme}
        onValueChange={(value) =>
          setTheme(value as "light" | "dark" | "system")
        }
      >
        {THEME_OPTIONS.map((option) => (
          <RadioGroup.Item key={option.value} value={option.value}>
            <div>
              <RadioGroup.Indicator />
            </div>

            <span>{option.label}</span>
          </RadioGroup.Item>
        ))}
      </RadioGroup.Root>
    </div>
  );
}
