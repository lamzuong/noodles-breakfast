import Link from "next/link";
import { NoodleLogo } from "@/components/noodle-logo";
import { LogoutButton } from "@/components/logout-button";
import { TopBarNav } from "@/components/top-bar-nav";
import { MobileMenu } from "@/components/mobile-menu";

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--color-border)] bg-surface">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
        <Link
          href="/dashboard"
          className="flex min-w-0 items-center gap-2 md:gap-3"
        >
          <NoodleLogo size={28} />
          <span className="truncate font-serif text-base font-bold text-dark md:text-lg">
            Noodles Breakfast
          </span>
          <span className="hidden border-l border-[color:var(--color-border)] pl-3 text-sm text-muted md:inline">
            Quản trị
          </span>
        </Link>

        <TopBarNav />

        <div className="hidden items-center gap-4 md:flex">
          <span className="hidden text-sm text-muted lg:inline">
            Xin chào, Admin
          </span>
          <LogoutButton />
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
