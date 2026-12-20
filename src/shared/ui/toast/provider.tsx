import * as Toast from '@radix-ui/react-toast';
import { useEffect, useState, type ReactNode } from 'react';
import type { ToastItem } from './toast';

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  useEffect(() => { const onToast = (event: Event) => { const item = (event as CustomEvent<ToastItem>).detail; setItems((current) => [...current.filter((toast) => toast.id !== item.id), item]); }; window.addEventListener('jonotes:toast', onToast); return () => window.removeEventListener('jonotes:toast', onToast); }, []);
  const remove = (id: string) => setItems((current) => current.filter((item) => item.id !== id));
  return <Toast.Provider swipeDirection="right">{children}{items.map((item) => <Toast.Root key={item.id} open onOpenChange={(open) => !open && remove(item.id)}><Toast.Title>{item.title}</Toast.Title>{item.description && <Toast.Description>{item.description}</Toast.Description>}<Toast.Close>Dismiss</Toast.Close></Toast.Root>)}<Toast.Viewport /></Toast.Provider>;
}
