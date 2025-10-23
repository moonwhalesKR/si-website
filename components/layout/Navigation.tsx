"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/types/navigation";
import { cn } from "@/lib/utils";

/**
 * Navigation Component
 * 현재 경로를 감지하여 active 상태 표시
 */
export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-6">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              isActive
                ? "text-primary font-semibold"
                : "text-muted-foreground"
            )}
          >
            {item.name}
          </Link>
        );
      })}
    </nav>
  );
}
