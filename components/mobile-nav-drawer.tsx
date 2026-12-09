"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { CONTENT_ITEMS, isNavItemActive, PRIMARY_SIDEBAR_ITEMS, type NavItem } from "@/components/nav-items";

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  onSearch?: () => void;
}

function MobileNavGroup({ items, pathname, onNavigate }: { items: NavItem[]; pathname: string; onNavigate: () => void }) {
  return (
    <ul className="flex flex-col gap-1">
      {items.map((item) => {
        const isActive = isNavItemActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link prefetch={false}
              href={item.href}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 transition ${
                isActive ? "bg-accent-soft text-accent" : "text-foreground active:bg-slate-100 dark:active:bg-white/10"
              }`}
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${isActive ? "bg-white dark:bg-surface text-accent shadow-sm" : "bg-slate-100 dark:bg-white/10 text-muted"}`}>
                {item.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{item.label}</span>
                <span className={`mt-0.5 block truncate text-[11px] ${isActive ? "text-accent/75" : "text-muted"}`}>{item.description}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Drawer menu cho mobile (☰ ở TopHeader mở/đóng). Bottom tab bar mobile chỉ
 * có 5 mục điều hướng chính; drawer này thêm đường vào cho nhóm "Nội dung"
 * (Từ vựng/Kanji/Ngữ pháp/Ôn thi) vốn không có chỗ trong tab bar cố định.
 * Tự cuộn riêng khi danh sách dài, đóng khi chọn mục / bấm nền / bấm X.
 */
export function MobileNavDrawer({ open, onClose, onSearch }: MobileNavDrawerProps) {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function close() {
    dialogRef.current?.close();
    onClose();
  }

  return (
    <dialog ref={dialogRef} data-study-overlay aria-label="Menu điều hướng"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      onKeyDown={(event) => event.stopPropagation()}
      className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[82vw] max-w-xs overflow-hidden bg-surface p-0 text-foreground shadow-xl backdrop:bg-slate-900/40">
      <div className="safe-top flex h-full flex-col">
        <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3.5">
          <span className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-accent text-sm font-bold text-accent-foreground shadow-sm">日</span>
            <span className="text-lg font-semibold tracking-tight">jp-go</span>
          </span>
          <button
            type="button"
            onClick={close}
            aria-label="Đóng menu"
            title="Đóng menu"
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-slate-100 dark:hover:bg-white/10 hover:text-foreground"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {onSearch && <button type="button" onClick={() => { close(); onSearch(); }}
          className="mx-3 mt-3 min-h-11 shrink-0 rounded-xl border border-border bg-surface-muted px-3 text-left text-sm font-semibold text-accent">
          Tìm từ vựng, Kanji, ngữ pháp
        </button>}
        <nav aria-label="Menu điều hướng" className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-4">
          <MobileNavGroup items={PRIMARY_SIDEBAR_ITEMS} pathname={pathname} onNavigate={close} />
          <div className="my-3 h-px bg-border" />
          <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Nội dung</p>
          <MobileNavGroup items={CONTENT_ITEMS} pathname={pathname} onNavigate={close} />
        </nav>
      </div>
    </dialog>
  );
}
