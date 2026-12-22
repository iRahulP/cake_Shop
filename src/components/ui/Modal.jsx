import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const Backdrop = (props) => {
  return <div className="dialog-backdrop" aria-hidden="true" onClick={props.onClose} />;
};

const ModalOverlay = (props) => {
  return (
    <div
      className="dialog-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby={props.labelledBy}
      tabIndex="-1"
      ref={props.dialogRef}
      onKeyDown={props.onKeyDown}
    >
      {props.children}
    </div>
  );
};

const Modal = (props) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const dialog = dialogRef.current;
    const focusableElements = dialog?.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    (focusableElements?.[0] || dialog)?.focus();

    return () => {
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      props.onClose();
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    const focusableElements = dialogRef.current?.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusableElements?.length) {
      event.preventDefault();
      dialogRef.current?.focus();
      return;
    }

    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const portalElement = document.getElementById('overlays');
  if (!portalElement) {
    throw new Error('The modal portal element was not found.');
  }

  return (
    <>
      {createPortal(<Backdrop onClose={props.onClose} />, portalElement)}
      {createPortal(
        <ModalOverlay
          labelledBy={props.labelledBy}
          dialogRef={dialogRef}
          onKeyDown={handleKeyDown}
        >
          {props.children}
        </ModalOverlay>,
        portalElement)
      }
    </>
  );
};

export default Modal;
