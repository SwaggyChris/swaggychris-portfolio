import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

type Props = {
  children: ReactNode;
};

export function PageShell({ children }: Props) {
  return (
    <div className="site">
      <Header />
      <main className="pageMain">{children}</main>
      <Footer />
    </div>
  );
}
