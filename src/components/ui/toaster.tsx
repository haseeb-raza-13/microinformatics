"use client";

import * as React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const ToastProvider = ToastPrimitive.Provider;
const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Viewport
    ref={ref}
    className={cn(
      "fixed bottom-0 right-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:max-w-[420px]",
      className
    )}
    {...props}
  />
));
ToastViewport.displayName = ToastPrimitive.Viewport.displayName;

type ToastType = { id: string; title: string; description?: string; variant?: "default" | "success" | "error" | "info" };

const toastQueue: ToastType[] = [];
type Listener = (toasts: ToastType[]) => void;
const listeners: Set<Listener> = new Set();

function emitToasts(toasts: ToastType[]) {
  listeners.forEach((l) => l([...toasts]));
}

export function toast(opts: Omit<ToastType, "id">) {
  const id = Math.random().toString(36).slice(2);
  toastQueue.push({ ...opts, id });
  emitToasts([...toastQueue]);
  setTimeout(() => {
    const idx = toastQueue.findIndex((t) => t.id === id);
    if (idx > -1) toastQueue.splice(idx, 1);
    emitToasts([...toastQueue]);
  }, 5000);
}

/** Reports a failed request. Pass null when the server could not be reached. */
export async function toastError(res: Response | null) {
  const body = await res?.json().catch(() => null);
  toast({
    title: "Error",
    description: body?.error ?? (res ? "Something went wrong" : "Could not reach the server. Please try again."),
    variant: "error",
  });
}

export function Toaster() {
  const [toasts, setToasts] = React.useState<ToastType[]>([]);

  React.useEffect(() => {
    const listener: Listener = (t) => setToasts(t);
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  }, []);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-400" />,
    error: <AlertCircle className="w-5 h-5 text-red-400" />,
    info: <Info className="w-5 h-5 text-blue-400" />,
    default: null,
  };

  return (
    <ToastProvider>
      {toasts.map((t) => (
        <ToastPrimitive.Root
          key={t.id}
          open
          className={cn(
            "flex items-start gap-3 rounded-xl border bg-white p-4 shadow-xl",
            "border-line text-ink",
            "data-[state=open]:animate-in data-[state=closed]:animate-out",
            "data-[state=closed]:fade-out-80 data-[state=open]:slide-in-from-bottom-4"
          )}
        >
          {icons[t.variant ?? "default"]}
          <div className="flex-1 min-w-0">
            <ToastPrimitive.Title className="text-sm font-semibold">{t.title}</ToastPrimitive.Title>
            {t.description && (
              <ToastPrimitive.Description className="text-xs text-muted mt-0.5">
                {t.description}
              </ToastPrimitive.Description>
            )}
          </div>
          <ToastPrimitive.Close className="text-muted hover:text-ink transition-colors">
            <X className="w-4 h-4" />
          </ToastPrimitive.Close>
        </ToastPrimitive.Root>
      ))}
      <ToastViewport />
    </ToastProvider>
  );
}
