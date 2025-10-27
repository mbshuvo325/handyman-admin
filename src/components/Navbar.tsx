"use client";
import { removeToken } from "../lib/auth";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    removeToken();
    router.push("/login");
  };

  return (
    <header style={{
      backgroundColor: "#ffffff",
      padding: "1rem",
      display: "flex",
      justifyContent: "flex-end",
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
    }}>
      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "#ef4444",
          color: "#ffffff",
          padding: "0.25rem 0.5rem",
          borderRadius: "0.25rem",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </header>
  );
}
