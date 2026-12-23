import { create } from 'zustand';

import type { IconName } from '@/components/ui/iconData';

export interface ToastOptions {
  message: string;
  icon?: IconName;
  actionLabel?: string;
  onAction?: () => void;
}

export interface DialogOptions {
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
}

export interface OptionRequest {
  productId: string;
  intent: 'cart' | 'buy';
  /** Removes the product from the wishlist once it is in the cart. */
  fromWishlist?: boolean;
  qty?: number;
}

interface UiState {
  toast: (ToastOptions & { id: number }) | null;
  dialog: DialogOptions | null;
  optionRequest: OptionRequest | null;
  showToast: (toast: ToastOptions) => void;
  hideToast: () => void;
  confirm: (dialog: DialogOptions) => void;
  closeDialog: () => void;
  requestOption: (request: OptionRequest) => void;
  closeOption: () => void;
}

let toastId = 0;

/** Short-lived interface state. Nothing here is saved to the device. */
export const useUi = create<UiState>()((set) => ({
  toast: null,
  dialog: null,
  optionRequest: null,
  showToast: (toast) => {
    toastId += 1;
    set({ toast: { ...toast, id: toastId } });
  },
  hideToast: () => set({ toast: null }),
  confirm: (dialog) => set({ dialog }),
  closeDialog: () => set({ dialog: null }),
  requestOption: (optionRequest) => set({ optionRequest }),
  closeOption: () => set({ optionRequest: null }),
}));

export const showToast = (toast: ToastOptions) => useUi.getState().showToast(toast);
export const confirm = (dialog: DialogOptions) => useUi.getState().confirm(dialog);
