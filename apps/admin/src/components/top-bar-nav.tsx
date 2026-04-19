"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/dashboard", label: "Thực đơn" },
  { href: "/dashboard/about", label: "Giới thiệu" },
  { href: "/dashboard/password", label: "Đổi mật khẩu" },
];

export function TopBarNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-2 md:flex">
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
              active
                ? "bg-red/10 text-red"
                : "text-body hover:bg-cream hover:text-dark"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function isActive(pathname: string, href: string): boolean {
  if (href === "/dashboard") {
    return pathname === "/dashboard" || pathname.startsWith("/dashboard/dishes");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
