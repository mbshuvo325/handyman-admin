import Link from "next/link";

export default function Sidebar() {
  return (
    <aside style={{
      width: "16rem",
      backgroundColor: "#1f2937",
      color: "#ffffff",
      minHeight: "100vh",
      padding: "1.5rem"
    }}>
      <h1 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "2rem" }}>Admin Panel</h1>
      <nav style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <Link href="/dashboard" style={{ color: "#ffffff" }}>Dashboard</Link>
        <Link href="/users" style={{ color: "#ffffff" }}>Users</Link>
        <Link href="/categories" style={{ color: "#ffffff" }}>Categories</Link>
        <Link href="/subcategories" style={{ color: "#ffffff" }}>Subcategories</Link>
      </nav>
    </aside>
  );
}
