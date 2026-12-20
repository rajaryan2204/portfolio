"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface DialogModalProps {
  isOpen: boolean;
  onClose: () => void;
  labelledBy: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export default function DialogModal({
  isOpen,
  onClose,
  labelledBy,
  maxWidthClass = "max-w-2xl",
  children,
}: DialogModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      if (dialog.open) return;
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", onClose);

    // Light-dismiss fallback for browsers without HTMLDialogElement closedBy
    let cleanupFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };

      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };

      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };

      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", onClose);
      cleanupFallback?.();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      {...({ closedby: "any" } as Record<string, string>)}
      className={`editorial-dialog rounded-sm ${maxWidthClass}`}
    >
      <div className="relative p-5 sm:p-8">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-sm border border-border bg-surface text-foreground-muted hover:text-foreground hover:border-foreground transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
