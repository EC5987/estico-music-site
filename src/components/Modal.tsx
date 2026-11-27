import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  onClose: () => void;
  title: string;
  navigation: ReactNode;
  children: ReactNode;
}

export function Modal({ onClose, title, navigation, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);

  const open = Boolean(title);
  useEffect(() => {
    if (!open) return;
    const panel = dialog.current!;
    const previousOverflow = document.body.style.overflow;
    panel.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      panel.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    body.current?.scrollTo(0, 0);
  }, [title]);

  return (
    <dialog ref={dialog} aria-label={title} className="studio-dialog"
      onCancel={event => { if (event.target === event.currentTarget) { event.preventDefault(); onClose(); } }}>
      <header className="border-b border-white/10 px-4 sm:px-7">
        <div className="flex items-center justify-between gap-2 pb-2 pt-4">
          <h2 className="font-raleway text-3xl font-light">{title}</h2>
          <button autoFocus onClick={onClose} aria-label={'Close ' + title}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-primary hover:bg-white/10">
            <X size={18} />
          </button>
        </div>
        {navigation}
      </header>
      <div ref={body} className="min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-7">
        {children}
      </div>
    </dialog>
  );
}
