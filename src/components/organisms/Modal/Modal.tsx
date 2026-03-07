import { useId } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import './Modal.css';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  const bodyId = useId();
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content className="modal-content" aria-describedby={bodyId}>
          <Dialog.Title className="modal-title">{title}</Dialog.Title>
          <div id={bodyId}>{children}</div>
          <Dialog.Close asChild>
            <button type="button" aria-label="Fechar modal">×</button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
