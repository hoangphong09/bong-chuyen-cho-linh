"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/luat-choi", label: "Luật chơi" },
  { href: "/vi-tri", label: "Các vị trí" },
];

export default function SiteNav() {
  const pathname = usePathname();
  // Trang chủ: header nằm đè lên nền section đầu để liền một mảng,
  // và chỉ giữ logo vì Luật chơi đã nằm ngay đầu trang.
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
      {!home && (
        <div className="links">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? "page" : undefined}>
              <span>{l.label}</span>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
