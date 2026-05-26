import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Store | EpiqU Digital Agency",
  robots: { index: false, follow: false },
};

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
