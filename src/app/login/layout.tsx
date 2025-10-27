export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        position: "fixed",       // fills the entire viewport
        top: 0,
        left: 0,
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#2c3394ff",
        margin: 0,
        padding: 0,
      }}
    >
      {children}
    </div>
  );
}
