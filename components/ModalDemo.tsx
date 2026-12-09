"use client";

import { useState } from "react";
import Button from "@/components/Button";
import Modal from "@/components/Modal";

export default function ModalDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open modal</Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <p className="modal-copy">
          Great ideas can start small. Take your time, keep it simple, and see
          where yours goes.
        </p>
      </Modal>
    </>
  );
}
