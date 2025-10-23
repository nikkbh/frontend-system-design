import { useEffect, useRef, useState } from "react";
import Toast, { type ToastProps } from "../components/toast";
import { cn } from "../lib/utils";

export type ToastPosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";
type ExtendedToast = ToastProps & { id: string };

const useToast = (position: ToastPosition) => {
  const [toasts, setToasts] = useState<ExtendedToast[]>([]);
  const timersRef = useRef<Record<string, number>>({});
  const idCounter = useRef(0);

  useEffect(() => {
    return () => {
      // cleanup all timers on unmount
      Object.values(timersRef.current).forEach((t) => clearTimeout(t));
      timersRef.current = {};
    };
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => {
      const toast = prev.find((t) => t.id === id);
      if (toast?.onClose) {
        try {
          toast.onClose();
        } catch {
          // ignore errors from user callback
        }
      }
      return prev.filter((t) => t.id !== id);
    });

    const timer = timersRef.current[id];
    if (timer) {
      clearTimeout(timer);
      delete timersRef.current[id];
    }
  };

  const triggerToast = (toastProps: ToastProps) => {
    const id = `${Date.now()}-${++idCounter.current}`;
    const extended: ExtendedToast = { ...toastProps, id };
    setToasts((prev) => [...prev, extended]);

    const duration = toastProps.duration ?? 3000;
    const timer = window.setTimeout(() => {
      removeToast(id);
    }, duration);
    timersRef.current[id] = timer;
  };

  const ToastComponent =
    toasts.length > 0 ? (
      <div
        className={cn(
          position === "top-left" && "top-4 left-4",
          position === "top-right" && "top-4 right-4",
          position === "bottom-left" && "bottom-4 left-4",
          position === "bottom-right" && "bottom-4 right-4",
          "fixed z-50 flex flex-col gap-2"
        )}
      >
        {toasts.map((t) => {
          const { id, ...toastProps } = t;
          return (
            <Toast
              key={id}
              {...toastProps}
              onClose={() => {
                // allow manual close from Toast component
                removeToast(id);
              }}
            />
          );
        })}
      </div>
    ) : null;

  return { ToastComponent, triggerToast };
};

export default useToast;
