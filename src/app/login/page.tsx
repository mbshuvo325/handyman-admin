"use client";
import { useState } from "react";
import api from "../../lib/api";
import { setToken, setRole } from "../../lib/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [step, setStep] = useState(1);
  const router = useRouter();

  const handleLogin = async () => {
    // login functionality here
    //setToken(res.data.token);
    //setRole(res.data.user.role);
    //console.log(email);
    router.push("/dashboard");
  };

  const routeToForgetPassword = async () => {

  };

  return (
    <div>
      <div
      style={{
        display: "flex",
        alignItems: "center",   // vertically center items
        justifyContent: "center", // horizontally center the row (optional)
        marginBottom: "1.5rem",
      }}
    >
  {/* Logo */}
  <img
    src="/logo.svg"         // path to your logo
    alt="FixBazar Logo"
    style={{
      width: "40px",
      height: "40px",
      marginRight: "0.75rem", // spacing between logo and text
    }}
  />

  {/* Text */}
  <span
    style={{
      fontSize: "1.25rem",
      fontWeight: "bold",
      color: "#ffffff", // or whatever color fits
    }}
  >
    Handyman Expert
  </span>
      </div>
      {/* Login Section */}
       <div
      style={{
        width: "24rem",
        padding: "2rem",
        borderRadius: "8px",
        backgroundColor: "#ffffff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      {/* Welcome Heading */}
      <h1
        style={{
          fontSize: "18px",
          fontWeight: "bold",
          marginBottom: "20 px",
          textAlign: "center",
          color: "#111827",
        }}
      >
        Welcome Back!
      </h1>
        <>
          <h2 style={{fontSize: "16px", fontWeight: "normal", marginBottom: "5px" }}>Enter email</h2>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", padding: "0.5rem", marginBottom: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }}
          />
          <h2 style={{fontSize: "16px", fontWeight: "normal", marginBottom: "5px" }}>Enter password</h2>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: "0.5rem", marginBottom: "5px", border: "1px solid #ccc", borderRadius: "4px" }}
          />
          <div style={{ marginTop: "0.5rem", textAlign: "right" }}>
          <button
            onClick={routeToForgetPassword}
            style={{
              background: "none",
              border: "none",
              color: "#3b82f6",      // blue text like a link
              cursor: "pointer",
              fontSize: "0.875rem",   // smaller text
              textDecoration: "underline",
              marginBottom: "10px"
            }}
          >
          Forget Password?
          </button>
        </div>
          <button style={{ width: "100%", padding: "10px",fontWeight: 'bold',backgroundColor: "#2c3394ff", color: "#fff", borderRadius: "4px" }} onClick={handleLogin}>
            Login
          </button>
        </>
       </div>
    </div>
  );
}
