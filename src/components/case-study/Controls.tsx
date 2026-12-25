"use client";

import { useRef, useState, type ReactNode } from "react";
import { Copy, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";

export function CopyButton({ code }: { code: string }) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setMessage("Copied");
    } catch {
      setMessage("Copy failed. Select the code manually.");
    }
  }
  return (
    <button type="button" onClick={copy} className="study-link px-3">
      <Copy size={15} aria-hidden />
      <span aria-live="polite">{message || "Copy"}</span>
    </button>
  );
}

export function Enlarge({ title, children }: { title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [zoom, setZoom] = useState(false);
  return (
    <>
      <button ref={trigger} type="button" className="study-link" aria-haspopup="dialog"
        aria-label={`Enlarge ${title}`} onClick={() => { setLoaded(true); dialog.current?.showModal(); }}>
        <Maximize2 size={15} aria-hidden /> Enlarge
      </button>
      <dialog ref={dialog} aria-label={title} onClose={() => {
        setZoom(false);
        trigger.current?.focus();
      }}>
        <div className="flex items-center justify-end gap-4">
          <button type="button" className="study-link" onClick={() => setZoom(!zoom)}>
            {zoom ? <ZoomOut size={16} aria-hidden /> : <ZoomIn size={16} aria-hidden />}
            {zoom ? "Fit" : "Zoom in"}
          </button>
          <button type="button" className="study-link" onClick={() => dialog.current?.close()}>
            <X size={18} aria-hidden /> Close
          </button>
        </div>
        <div className="media-scroll" role="region" tabIndex={0} aria-label={title} data-zoom={zoom}>
          {loaded && children}
        </div>
      </dialog>
    </>
  );
}
