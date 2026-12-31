"use client";

import { createContext, useContext, useLayoutEffect, useRef } from "react";
import Button from "@/app/components/button";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

const ModalContext = createContext<(() => void) | null>(null);

export function ModalTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-bold">{children}</h2>;
}

export function ModalContent({ children }: { children: React.ReactNode }) {
  return <div className="mt-4 block">{children}</div>;
}

export function ModalFooter({ children }: { children: React.ReactNode }) {
  return <div className="mt-6 flex justify-end gap-2">{children}</div>;
}

export function ModalCloseButton({ children }: { children: React.ReactNode }) {
  const onClose = useContext(ModalContext);

  if (!onClose) throw new Error("모달 컴포넌트 안에서 사용해야 합니다.");

  return (
    <Button variant="outline" onClick={onClose}>
      {children}
    </Button>
  );
}

export function Modal({ open, onClose, children }: ModalProps) {
  // if (!open) return null;

  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    if (!open) return;

    const dialogEl = ref.current;

    dialogEl?.showModal();
    return () => dialogEl?.close();
  }, [open]);

  return (
    <ModalContext value={onClose}>
      <dialog className="fixed inset-0 flex items-center justify-center bg-black/50">
        <div className="w-96 rounded-xl bg-white p-6">{children}</div>
      </dialog>
    </ModalContext>
  );
}
