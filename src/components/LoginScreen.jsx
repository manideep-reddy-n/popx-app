import { useEffect, useState } from "react";
import { BTN_LOGIN_BG, PURPLE, TEXT_DARK, TEXT_GRAY, floatingLabel, inputStyle, inputWrapper, phoneFrame } from "./styles";

export default function LoginScreen({ navigate }) {
  const [email, setEmail] = useState("Marry@gmail.com");
  const [password, setPassword] = useState("12345678");
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (!blink) return;
    const timer = setTimeout(() => setBlink(false), 1000);
    return () => clearTimeout(timer);
  }, [blink]);

  const handleLogin = () => {
    if (email && password) navigate("profile");
  };

  const triggerBlink = () => {
    if (!email || !password) {
      setBlink(true);
    }
  };

  return (
    <div style={{ ...phoneFrame }}>
      <div style={{ padding: "42px 24px 24px" }}>
        <button
          onClick={() => navigate("landing")}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            padding: 0,
            marginBottom: 18,
            fontSize: 18,
            color: TEXT_DARK,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span style={{ fontSize: 18, lineHeight: 1 }}>&larr;</span>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Back</span>
        </button>
        <h1
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: TEXT_DARK,
            lineHeight: 1.3,
            margin: "0 0 14px",
          }}
        >
          Signin to your
          <br />
          PopX account
        </h1>
        <p
          style={{
            fontSize: 14,
            color: TEXT_GRAY,
            lineHeight: 1.6,
            margin: "0 0 32px",
          }}
        >
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <div style={inputWrapper}>
          <label style={floatingLabel}>Email Address</label>
          <input
            style={inputStyle}
            type="email"
            placeholder="Enter email address"
            value={email}
            onFocus={triggerBlink}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={{ ...inputWrapper, marginBottom: 32 }}>
          <label style={floatingLabel}>Password</label>
          <input
            style={inputStyle}
            type="password"
            placeholder="Enter password"
            value={password}
            onFocus={triggerBlink}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "14px",
            backgroundColor: blink
              ? "#d9ecff"
              : email && password
              ? PURPLE
              : BTN_LOGIN_BG,
            color: email && password ? "#fff" : "#888",
            border: "none",
            borderRadius: 6,
            fontSize: 15,
            fontWeight: 600,
            cursor: email && password ? "pointer" : "not-allowed",
            transition: blink ? "background-color 0.2s" : "background-color 0.2s",
          }}
        >
          Login
        </button>

        <p style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: TEXT_GRAY }}>
          Don't have an account?{" "}
          <span
            onClick={() => navigate("signup")}
            style={{ color: PURPLE, cursor: "pointer", fontWeight: 600 }}
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}
