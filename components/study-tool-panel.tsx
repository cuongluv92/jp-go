"use client";

import Link from "next/link";
import { useEffect, useId, useRef, type ComponentPropsWithRef, type ReactNode } from "react";
import styles from "./study-tool-panel.module.css";

const paths = {
  print: "M7 8V3h10v5 M7 17H4V9h16v8h-3 M7 14h10v7H7z M16 11h1",
  write: "M4 20l4-1 12-12-3-3L5 16l-1 4z M14 7l3 3 M3 22h18",
  download: "M12 3v12 M7 10l5 5 5-5 M4 16v4h16v-4",
  settings: "M3 7h8m4 0h6M3 17h3m4 0h11 M11 4v6 M7 14v6",
  chart: "M4 3v17h17 M8 16v-5m5 5V6m5 10v-7",
};

type StudyIcon = keyof typeof paths;

function ToolIcon({ icon }: { icon: StudyIcon }) {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[icon]}/></svg>;
}

export function StudyIconLink({ title, icon, href }: { title: string; icon: StudyIcon; href: string }) {
  return <Link href={href} className={styles.tool} aria-label={title} title={title} prefetch={false}>
    <ToolIcon icon={icon} />
  </Link>;
}

export function StudyIconButton({ title, icon, children, ...props }: ComponentPropsWithRef<"button"> & {
  title: string; icon: StudyIcon;
}) {
  return <button type="button" className={styles.tool} aria-label={title} title={title} {...props}>
    <ToolIcon icon={icon} />
    {children}
  </button>;
}

export function StudyToolPanel({ title, icon, initiallyOpen = false, children }: {
  title: string;
  icon: StudyIcon;
  initiallyOpen?: boolean;
  children: ReactNode;
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const openOnMount = useRef(initiallyOpen);
  useEffect(() => {
    if (openOnMount.current && dialog.current && !dialog.current.open) {
      trigger.current?.focus({ preventScroll: true });
      dialog.current.showModal();
    }
  }, []);
  return <>
    <StudyIconButton ref={trigger} title={title} icon={icon} aria-haspopup="dialog" aria-controls={id}
      onClick={() => dialog.current?.showModal()} />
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
