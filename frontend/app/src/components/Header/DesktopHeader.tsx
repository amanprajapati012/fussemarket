"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

import MegaMenu from "./MegaMenu";
import { navigation, standaloneNavigation } from "./navigation";

type DesktopHeaderProps = {
  onNavigate?: () => void;
};

const CLOSE_DELAY = 150; // ms - hover intent

export default function DesktopHeader({ onNavigate }: DesktopHeaderProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const clearTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = (label: string) => {
    clearTimer();
    setActiveMenu(label);
  };

  const scheduleClose = () => {
    clearTimer();
    closeTimer.current = setTimeout(() => setActiveMenu(null), CLOSE_DELAY);
  };

  const closeNow = () => {
    clearTimer();
    setActiveMenu(null);
  };

  // route change hone par menu band
  useEffect(() => {
    closeNow();
  }, [pathname]);

  useEffect(() => clearTimer, []);

  const handleLinkClick = () => {
    closeNow();
    onNavigate?.();
  };

  const baseItem =
    "flex items-center gap-1.5 rounded-full px-3 py-2.5 text-[14px] font-medium transition-colors duration-200";

  return (
    <div className="relative hidden lg:block" onMouseLeave={scheduleClose}>
      <nav
        aria-label="Main navigation"
        className="flex items-center justify-center gap-0.5"
      >
        {navigation.map((item) => {
          const hasMenu = Boolean(item.groups?.length);
          const isActive = activeMenu === item.label;

          return (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() =>
                hasMenu ? openMenu(item.label) : scheduleClose()
              }
            >
              {hasMenu ? (
                <>
                  <Link
                    href={item.href}
                    aria-expanded={isActive}
                    aria-haspopup="true"
                    onClick={handleLinkClick}
                    onFocus={() => openMenu(item.label)}
                    className={`group ${baseItem} ${
                      isActive
                        ? "bg-[var(--surface-pink)] text-[var(--brand-pink)]"
                        : "text-[var(--text-primary)] hover:text-[var(--brand-pink)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      size={14}
                      strokeWidth={2}
                      className={`transition-transform duration-200 ${
                        isActive ? "rotate-180" : ""
                      }`}
                    />
                  </Link>

                  <MegaMenu
                    item={item}
                    isOpen={isActive}
                    onClose={closeNow}
                    onMouseEnter={() => openMenu(item.label)}
                  />
                </>
              ) : (
                <Link
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`${baseItem} text-[var(--text-primary)] hover:bg-[var(--surface-pink)] hover:text-[var(--brand-pink)]`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          );
        })}

        {standaloneNavigation.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={handleLinkClick}
            onMouseEnter={scheduleClose}
            className={`${baseItem} text-[var(--text-primary)] hover:bg-[var(--surface-pink)] hover:text-[var(--brand-pink)]`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}