import { cn } from "@/lib/utils";
import Header from "../Header";
import Footer from "../Footer";

export function PageShell({
  children,
  className,
  showFooter = true,
}: {
  children: React.ReactNode;
  className?: string;
  showFooter?: boolean;
}) {
  return (
    <div className="grain-overlay flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className={cn("flex-1 min-h-0", className)}>{children}</main>
      {showFooter ? <Footer /> : null}
    </div>
  );
}
