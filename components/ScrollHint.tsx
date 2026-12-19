"use client";

import { useSyncExternalStore } from "react";

// Dấu hiệu nhỏ ở góc dưới bên phải: báo còn nội dung bên dưới. Ẩn khi đã cuộn.
function subscribe(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
}
const getScrolled = () => window.scrollY > 120;
const getServerScrolled = () => false;

export default function ScrollHint() {
  const scrolled = useSyncExternalStore(subscribe, getScrolled, getServerScrolled);

  return (
    <button
      type="button"
      className={`scroll-hint${scrolled ? " gone" : ""}`}
      onClick={() => window.scrollBy({ top: window.innerHeight * 0.85, behavior: "smooth" })}
      aria-label="Cuộn xuống để xem thêm"
      tabIndex={scrolled ? -1 : 0}
    >
      <span className="scroll-hint-text">Cuộn xuống</span>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 9 L12 15 L18 9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
