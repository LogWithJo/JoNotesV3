export function ThemeRadioGroup() {
  return <div>4</div>;

  // return (
  //   <div>
  //     <label>Theme</label>

  //     <RadioGroup.Root
  //       value={theme}
  //       onValueChange={(value) =>
  //         setTheme(value as "light" | "dark" | "system")
  //       }
  //     >
  //       {THEME_OPTIONS.map((option) => (
  //         <RadioGroup.Item key={option.value} value={option.value}>
  //           <div>
  //             <RadioGroup.Indicator />
  //           </div>

  //           <span>{option.label}</span>
  //         </RadioGroup.Item>
  //       ))}
  //     </RadioGroup.Root>
  //   </div>
  // );
}
