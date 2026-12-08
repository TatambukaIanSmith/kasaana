'use client';

import { Trash2 } from 'lucide-react';
import { useEffect } from 'react';

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  itemName: string;
  description?: string;
  isDeleting?: boolean;
}

export function DeleteModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  itemName,
  description,
  isDeleting = false,
}: DeleteModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className="relative w-full max-w-md bg-gradient-to-b from-neutral-900 to-neutral-950 rounded-3xl shadow-2xl transform transition-all border border-neutral-800"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Content */}
          <div className="px-8 py-10 space-y-6">
            {/* Icon */}
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-neutral-800/50 rounded-2xl flex items-center justify-center border border-neutral-700/50">
                <Trash2 className="w-10 h-10 text-red-500" strokeWidth={2.5} />
              </div>
            </div>

            {/* Text */}
            <div className="text-center space-y-3">
              <h2 className="text-2xl font-semibold text-white">
                {title}
              </h2>
              <p className="text-neutral-400 text-base">
                Confirm action for{' '}
                <span className="text-white font-medium">"{itemName}"</span>
              </p>
              {description && (
                <p className="text-sm text-neutral-500">{description}</p>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-2">
              <button
                onClick={onConfirm}
                disabled={isDeleting}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide text-sm"
              >
                {isDeleting ? 'CONFIRMING...' : 'CONFIRM'}
              </button>
              <button
                onClick={onClose}
                disabled={isDeleting}
                className="w-full py-4 bg-neutral-800/50 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-300 font-semibold rounded-2xl transition-all duration-200 border border-neutral-700/50 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide text-sm"
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
