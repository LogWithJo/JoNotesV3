import { useTheme } from "../../../shared/lib/theme/use-theme";

const options = [
  {
    value: "light" as const,
    label: "Light",
    description: "Bright and focused",
  },
  {
    value: "system" as const,
    label: "System",
    description: "Follow your device",
  },
  { value: "dark" as const, label: "Dark", description: "Easy on the eyes" },
];

export function ThemeRadioGroup() {
  const { theme, setTheme } = useTheme();
  return <div></div>;
}
