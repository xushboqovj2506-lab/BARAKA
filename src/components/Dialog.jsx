import { useEffect, useRef } from 'react';

const openDialogs = [];
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled])';

// Closes on Escape, keeps Tab inside (when modal), and gives focus back afterwards.
export default function Dialog({ overlay, className, label, modal = true, onClose, children }) {
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);

  useEffect(() => { closeRef.current = onClose; });

  useEffect(() => {
    const panel = panelRef.current;
    const previousFocus = document.activeElement;
    const entry = {};
    openDialogs.push(entry);
    panel.focus({ preventScroll: true });

    const onKeyDown = event => {
      if (openDialogs[openDialogs.length - 1] !== entry) return;
      if (event.key === 'Escape') {
        event.stopImmediatePropagation();
        closeRef.current();
        return;
      }
      if (!modal || event.key !== 'Tab') return;
      const items = [...panel.querySelectorAll(FOCUSABLE)];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === panel || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      openDialogs.splice(openDialogs.indexOf(entry), 1);
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [modal]);

  const panel = (
    <section ref={panelRef} className={className} role="dialog" aria-modal={modal} aria-label={label} tabIndex={-1}>
      {children}
    </section>
  );
  if (!overlay) return panel;
  return (
    <div className={overlay} onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
      {panel}
    </div>
  );
}
