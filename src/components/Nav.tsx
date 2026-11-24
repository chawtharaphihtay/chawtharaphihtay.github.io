"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { nav, personal } from "@/content/data";
import { ThemeToggle } from "./ThemeToggle";
import { useActiveSection } from "./useActiveSection";

export function Nav() {
  const [raised, setRaised] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeId = useActiveSection();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setRaised(y > 8));

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => { if (desktop.matches) dialogRef.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    closeOnDesktop();
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  function openMenu() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function containMenuFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50">
        <div className={`container-edit flex items-center justify-between transition-all duration-300 ${raised ? "py-3" : "py-6"}`}>
          <div className={`flex items-center justify-between w-full rounded-full border transition-all duration-300 ${raised ? "border-line bg-paper/70 backdrop-blur-xl px-4 py-2 shadow-[0_1px_0_0_var(--line)]" : "border-transparent px-3 py-1.5"}`}>
            <a href="#top" className="flex min-h-11 min-w-11 items-center justify-center" aria-label={`${personal.name} — home`}>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line-strong font-mono text-[11px]">{personal.initials}</span>
            </a>
            <nav className="hidden md:flex items-center gap-4 lg:gap-8" aria-label="Primary">
              {nav.map((item) => {
                const active = activeId === item.href.slice(1);
                return (
                  <a key={item.href} href={item.href} aria-current={active ? "location" : undefined} className={`group inline-flex min-h-11 items-center text-sm transition-colors ${active ? "text-accent" : "text-ink-soft hover:text-ink"}`}>
                    <span className={`relative isolate inline-block before:absolute before:inset-[-7px_-11px] before:rounded-full before:content-[''] before:-z-10 lg:before:inset-[-7px_-13px] ${active ? "before:bg-accent-soft before:opacity-100" : "before:bg-ink/5 before:opacity-0 group-hover:before:opacity-100"}`}>
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </nav>
            <div className="hidden md:flex items-center gap-2 lg:gap-3">
              <ThemeToggle />
              <a href="#contact" className="inline-flex min-h-11 items-center rounded-full border border-ink px-4 py-2 font-mono text-xs uppercase tracking-wide hover:bg-ink hover:text-paper transition-colors">Let&apos;s work together</a>
            </div>
            <div className="flex md:hidden items-center gap-2">
              <ThemeToggle />
              <button type="button" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-navigation" aria-haspopup="dialog" onClick={openMenu} className="flex h-11 w-11 items-center justify-center rounded-full border border-line">
                <Menu aria-hidden="true" size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>
      <dialog ref={dialogRef} id="mobile-navigation" aria-label="Navigation menu" onClose={() => setOpen(false)} onKeyDown={containMenuFocus} className="mobile-navigation fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-paper p-6 text-ink backdrop:bg-paper">
        <div className="flex justify-end">
          <button type="button" aria-label="Close menu" onClick={() => dialogRef.current?.close()} className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong">
            <X aria-hidden="true" size={18} />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex min-h-[calc(100dvh-7rem)] flex-col justify-center gap-4 px-2 py-8">
          {nav.map((item) => {
            const active = activeId === item.href.slice(1);
            return <a key={item.href} href={item.href} onClick={() => dialogRef.current?.close()} aria-current={active ? "location" : undefined} className={`w-fit py-1 font-display text-4xl ${active ? "text-accent" : "text-ink"}`}><span className="inline-block pb-1">{item.label}</span></a>;
          })}
          <a href="#contact" onClick={() => dialogRef.current?.close()} className="mt-4 inline-flex min-h-11 w-fit items-center rounded-full border border-ink px-5 py-3 font-mono text-sm uppercase tracking-wide">Let&apos;s work together</a>
        </nav>
      </dialog>
    </>
  );
}
