"use client";

import { useState } from "react";
import Button from "../components/button";
import {
  Modal,
  ModalContent,
  ModalFooter,
  ModalTitle,
} from "../../components/organisms/modal";

export default function ModalPage() {
  const [open, setOpen] = useState(false);

  return (
    <main className="flex h-screen items-center justify-center">
      <Button onClick={() => setOpen(true)}>이름 바꾸기</Button>
      <Modal open={open} onClose={() => setOpen(false)}>
        <ModalTitle>이름 바꾸기</ModalTitle>
        <ModalContent>
          <label className="mt-4 block text-sm">
            새 이름
            <input className="mt-1 w-full rounded-md border border-border px-3 py-2" />
          </label>
        </ModalContent>
        <ModalFooter>
          <Button variant="outline" onSubmit={() => setOpen(false)}>
            취소
          </Button>
          <Button onSubmit={() => setOpen(false)}>저장</Button>
        </ModalFooter>
      </Modal>
    </main>
  );
}
