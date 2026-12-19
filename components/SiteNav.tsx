"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/luat-choi", label: "Luật chơi" },
  { href: "/vi-tri", label: "Các vị trí" },
];

export default function SiteNav() {
  const pathname = usePathname();
  // Trang chủ: header nằm đè lên nền Hero để hai phần liền một mảng,
  // và có lời nhắc hướng người mới tới hai mục menu.
  const home = pathname === "/";
  return (
    <nav className={`site-nav${home ? " overlay" : ""}`} aria-label="Menu chính">
      <Link className="brand" href="/">
        <svg className="brand-ball" viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="13.5" fill="#FFD339" stroke="#12235E" strokeWidth="3" />
          <path d="M4.5 11 Q16 13 22 3.5 M7 25 Q16 13 29 19 M16 16 Q12 23 15 29.5" fill="none" stroke="#12235E" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        Bóng chuyền cho Linh
      </Link>
      <div className="nav-right">
        {home && (
          <p className="nav-hint" id="nav-hint">
            <span className="nav-hint-q">Chưa biết bóng chuyền là gì?</span>
            <span className="nav-hint-go">Bắt đầu tìm hiểu ở đây nhé</span>
            <svg className="nav-hint-arrow" viewBox="0 0 56 28" aria-hidden="true">
              <path d="M3 22 C 16 26, 34 22, 46 10" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M37 8 L 47 9 L 45 19" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </p>
        )}
        <div className="links">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname.startsWith(l.href) ? "page" : undefined}
              aria-describedby={home ? "nav-hint" : undefined}
              className={home && i === 0 ? "first-step" : undefined}
            >
              <span>{l.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
