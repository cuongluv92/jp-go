"use client";

import { useId, useRef, type ReactNode } from "react";
import styles from "./study-tool-panel.module.css";

const paths = {
  print: "M7 8V3h10v5 M7 17H4V9h16v8h-3 M7 14h10v7H7z M16 11h1",
  settings: "M3 7h8m4 0h6M3 17h3m4 0h11 M11 4v6 M7 14v6",
  chart: "M4 3v17h17 M8 16v-5m5 5V6m5 10v-7",
};

export function StudyToolPanel({ title, icon, label, children }: {
  title: string;
  icon: keyof typeof paths;
  label?: string;
  children: ReactNode;
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <button type="button" className={styles.tool} aria-haspopup="dialog" aria-controls={id}
      aria-label={title} title={title} onClick={() => dialog.current?.showModal()}>
      <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[icon]}/></svg>
      {label}
    </button>
    <dialog ref={dialog} id={id} aria-labelledby={id+"-title"} className={styles.panel}
      onClick={event => { if (event.target === dialog.current) dialog.current?.close(); }}
      onKeyDown={event => event.stopPropagation()}>
      <div className={styles.inner}>
        <header className={styles.head}><h2 id={id+"-title"}>{title}</h2>
          <button type="button" className={styles.tool} aria-label="Đóng bảng" onClick={() => dialog.current?.close()}>×</button>
        </header>
        <div className={styles.body}>{children}</div>
      </div>
    </dialog>
  </>;
}
