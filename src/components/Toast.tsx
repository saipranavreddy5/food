import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Toast: React.FC = () => {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm animate-toast-in"
    >
      <div className="bg-light-inverse-surface text-light-inverse-on-surface rounded-lg px-4 py-3 shadow-lg flex items-center gap-3">
        <CheckCircle2 className="w-4 h-4 text-[#DCF0E2] shrink-0" aria-hidden="true" />
        <span className="font-body text-body-md flex-1">{toast.text}</span>
        {toast.actionLabel && toast.onAction && (
          <button
            type="button"
            onClick={() => {
              toast.onAction?.();
              dismissToast();
            }}
            className="font-label text-label-md text-[#FFDCC0] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            {toast.actionLabel}
          </button>
        )}
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="text-light-inverse-on-surface/70 hover:text-light-inverse-on-surface cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
