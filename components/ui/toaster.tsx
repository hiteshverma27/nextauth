"use client";

import * as React from "react";
import * as RadixToast from "@radix-ui/react-toast";

type ToastProps = {
  title?: React.ReactNode;
  description?: React.ReactNode;
  duration?: number;
  type?: "foreground" | "background";
};

const ToastContext = React.createContext<{
  publish: (t: ToastProps) => void;
} | null>(null);

export function ToasterProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastProps[]>([]);

  const publish = React.useCallback((t: ToastProps) => {
    setToasts((s) => [...s, t]);
  }, []);

  return (
    <ToastContext.Provider value={{ publish }}>
      <RadixToast.Provider swipeDirection="right">
        {children}
        <div>
          {toasts.map((t, i) => (
            <RadixToast.Root
              key={i}
              className="ToastRoot"
              open
              onOpenChange={() => {
                setToasts((s) => s.filter((_, idx) => idx !== i));
              }}
              duration={t.duration}
              type={t.type}
            >
              {t.title && (
                <RadixToast.Title className="ToastTitle">{t.title}</RadixToast.Title>
              )}
              {t.description && (
                <RadixToast.Description asChild>
                  <div className="ToastDescription">{t.description}</div>
                </RadixToast.Description>
              )}
              <RadixToast.Close className="ToastClose">Dismiss</RadixToast.Close>
            </RadixToast.Root>
          ))}
        </div>
        <RadixToast.Viewport className="ToastViewport" />
      </RadixToast.Provider>
    </ToastContext.Provider>
  );
}

export function useToaster() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToaster must be used within ToasterProvider");
  return ctx;
}

// an imperative helper for components that can't access hooks easily
export const toaster = {
  publish: (t: ToastProps) => {
    // noop - replaced at runtime by the provider via ref if needed
    console.warn("Toaster not ready");
  },
};

export default ToasterProvider;
