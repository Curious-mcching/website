import type { ReactNode } from "react";

export function HomeHeader({ children }: { children: ReactNode }) {
  return <div className="home-header">{children}</div>;
}
