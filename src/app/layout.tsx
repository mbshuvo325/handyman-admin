"use client";
import { usePathname } from "next/navigation";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname.startsWith("/login");

  return (
    <html lang="en">
      <body style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial, Helvetica, sans-serif" }}>
        {!isLoginPage && <Sidebar />}
        <div style={{ flex: 1 }}>
          {!isLoginPage && <Navbar />}
          {children}
        </div>
      </body>
    </html>
  );
}