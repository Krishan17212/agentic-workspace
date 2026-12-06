"use client";

import { usePathname } from "next/navigation";
import SiteHeader from "./SiteHeader";

const AppShell = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const isFullScreenRoute =
    pathname?.startsWith("/workspace/") || pathname?.startsWith("/shared");
  if (isFullScreenRoute) {
    return <>{children}</>;
  }
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col pt-18">{children}</main>
    </>
  );
};

export default AppShell;
