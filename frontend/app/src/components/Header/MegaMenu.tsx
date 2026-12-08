"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import type { MegaMenuGroup, NavigationItem } from "./navigation";

type MegaMenuProps = {
  item: NavigationItem | null;
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
};

export default function MegaMenu({
  item,
  isOpen,
  onClose,
  onMouseEnter,
}: MegaMenuProps) {
  const groups = item?.groups ?? [];
  const [activeGroup, setActiveGroup] = useState<MegaMenuGroup | null>(
    groups[0] ?? null
  );

  useEffect(() => {
    if (isOpen) setActiveGroup(groups[0] ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!item || !isOpen || !groups.length) return null;

  const isMega = item.layout === "mega";

  /* ---------- SIMPLE DROPDOWN (Solutions / Industries / Resources / Company) ---------- */
  if (!isMega) {
    const list = groups[0].items;

    return (
      <div
        className="absolute left-0 top-full z-[80] pt-3"
        onMouseEnter={onMouseEnter}
      >
        <div className="w-[260px] rounded-[18px] border border-[var(--border)] bg-white p-2 shadow-[var(--shadow-lg)] animate-in fade-in slide-in-from-top-1 duration-200">
          {list.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              onClick={onClose}
              className="group flex items-center justify-between rounded-[11px] px-3 py-2.5 text-[13px] font-medium text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--surface-pink)] hover:text-[var(--brand-pink)]"
            >
              <span className="truncate">{link.title}</span>
              <ChevronRight
                size={14}
                strokeWidth={1.8}
                className="shrink-0 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
              />
            </Link>
          ))}
        </div>
      </div>
    );
  }

  /* ---------- MEGA MENU (Services) ---------- */
  return (
    <div
      className="absolute left-0 top-full z-[80] pt-3"
      onMouseEnter={onMouseEnter}
    >
      <div className="relative flex items-start animate-in fade-in slide-in-from-top-1 duration-200">
        {/* LEFT: categories */}
        <div className="w-[300px] rounded-[18px] border border-[var(--border)] bg-white p-2 shadow-[var(--shadow-lg)]">
          {groups.map((group) => {
            const isActive = activeGroup?.title === group.title;

            return (
              <Link
                key={group.title}
                href={group.href}
                onClick={onClose}
                onMouseEnter={() => setActiveGroup(group)}
                onFocus={() => setActiveGroup(group)}
                className={`group flex w-full items-center gap-3 rounded-[12px] px-3 py-3 text-left transition-colors duration-200 ${
                  isActive
                    ? "bg-[var(--surface-pink)] text-[var(--brand-pink)]"
                    : "text-[var(--text-primary)] hover:bg-[var(--surface-pink)] hover:text-[var(--brand-pink)]"
                }`}
              >
                <span className="min-w-0 flex-1 truncate text-[13px] font-semibold tracking-[-0.01em]">
                  {group.title}
                </span>
                <ChevronRight
                  size={15}
                  strokeWidth={1.8}
                  className={`shrink-0 transition-transform duration-200 ${
                    isActive ? "translate-x-0.5" : "opacity-60"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* RIGHT: flyout */}
        {activeGroup && (
          <div
            key={activeGroup.title}
            className="ml-2 w-[330px] rounded-[18px] border border-[var(--border)] bg-white p-2 shadow-[var(--shadow-lg)] animate-in fade-in slide-in-from-left-1 duration-200"
          >
            <div className="border-b border-[var(--border)] px-3 pb-2.5 pt-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--brand-pink)]">
                {item.label}
              </p>
              <Link
                href={activeGroup.href}
                onClick={onClose}
                className="mt-0.5 flex items-center gap-1 text-[14px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition-colors hover:text-[var(--brand-pink)]"
              >
                {activeGroup.title}
                <ChevronRight
                  size={13}
                  strokeWidth={1.8}
                  className="text-[var(--brand-blue)]"
                />
              </Link>
            </div>

            <div className="p-1">
              {activeGroup.items.map((service) => (
                <Link
                  key={service.title}
                  href={service.href}
                  onClick={onClose}
                  className="group flex items-center gap-3 rounded-[11px] px-2.5 py-2 transition-colors duration-200 hover:bg-[var(--surface-pink)]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-[var(--blue-soft)] text-[11px] font-semibold text-[var(--brand-blue)] transition-colors duration-200 group-hover:bg-[var(--brand-pink)] group-hover:text-white">
                    →
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[12px] font-semibold text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--brand-pink)]">
                    {service.title}
                  </span>
                  <ChevronRight
                    size={13}
                    strokeWidth={1.8}
                    className="shrink-0 text-[var(--brand-blue-light)] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}