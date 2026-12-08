"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Fades each new page in. Pure CSS (see `.route-enter` in globals.css): no JS animation engine,
 * no exit animation that would delay navigation, and no `transform` on the wrapper, which would
 * turn it into the containing block for every `position: fixed` descendant.
 */
export default function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="route-enter min-w-0 flex-1">
      {children}
    </div>
  );
}
