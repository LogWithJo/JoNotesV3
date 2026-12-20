import type { ReactNode } from "react";

export function ToastProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
  // return <Toast.Provider swipeDirection="right">{children}{items.map((item) => <Toast.Root key={item.id} open onOpenChange={(open) => !open && remove(item.id)}><Toast.Title>{item.title}</Toast.Title>{item.description && <Toast.Description>{item.description}</Toast.Description>}<Toast.Close>Dismiss</Toast.Close></Toast.Root>)}<Toast.Viewport /></Toast.Provider>;
}
