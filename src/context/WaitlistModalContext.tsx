"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { WaitlistModal } from "@/components/WaitlistModal";

interface WaitlistModalCtx {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const WaitlistModalCtx = createContext<WaitlistModalCtx | null>(null);

export function useWaitlistModal(): WaitlistModalCtx {
  const ctx = useContext(WaitlistModalCtx);
  if (!ctx) throw new Error("useWaitlistModal must be used within WaitlistModalProvider");
  return ctx;
}

interface ProviderProps {
  children: ReactNode;
  initialReferral?: string;
  initialSource?: string;
}

export function WaitlistModalProvider({
  children,
  initialReferral = "",
  initialSource = "",
}: ProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  return (
    <WaitlistModalCtx.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      {isOpen && (
        <WaitlistModal
          onClose={closeModal}
          initialReferral={initialReferral}
          initialSource={initialSource}
        />
      )}
    </WaitlistModalCtx.Provider>
  );
}
