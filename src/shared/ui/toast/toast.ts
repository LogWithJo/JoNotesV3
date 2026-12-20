export type ToastItem = { id: string; title: string; description?: string; variant: 'default' | 'error' | 'success' };
export const toast = {
  show(item: Omit<ToastItem, 'id'> & { id?: string }) { window.dispatchEvent(new CustomEvent('jonotes:toast', { detail: { ...item, id: item.id ?? crypto.randomUUID() } })); },
  error(message: string, id?: string) { this.show({ title: message, variant: 'error', id }); },
  success(message: string, id?: string) { this.show({ title: message, variant: 'success', id }); },
};
