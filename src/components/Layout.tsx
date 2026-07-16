import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100">
      <Header />
      <main className="pt-16 pb-24">
        {children}
      </main>
      <Footer />
    </div>
  );
}