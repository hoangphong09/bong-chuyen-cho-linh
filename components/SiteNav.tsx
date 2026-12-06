"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/luat-choi", label: "Luật chơi" },
  { href: "/vi-tri", label: "Các vị trí" },
  { href: "/ky-nang", label: "Kỹ năng cơ bản" },
];

export default function SiteNav() {
  const pathname = usePathname();
  return (
    <nav className="site-nav" aria-label="Menu chính">
      <Link className="brand" href="/">
        Bóng chuyền cho Linh
      </Link>
      <div className="links">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={pathname.startsWith(l.href) ? "page" : undefined}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
