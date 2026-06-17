import { useState } from "react";
import { PURPLE, TEXT_DARK, floatingLabel, inputStyle, inputWrapper, phoneFrame } from "./styles";

export default function SignupScreen({ navigate }) {
  const [form, setForm] = useState({
    fullName: "Marry Doe",
    phone: "+91 9876543210",
    email: "Marry@gmail.com",
    password: "12345678",
    company: "PopX Studio",
    isAgency: "yes",
  });

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const fields = [
    { key: "fullName", label: "Full Name*", placeholder: "Marry Doe", type: "text" },
    { key: "phone", label: "Phone number*", placeholder: "+91 9876543210", type: "tel" },
    { key: "email", label: "Email address*", placeholder: "Marry@gmail.com", type: "email" },
    { key: "password", label: "Password *", placeholder: "12345678", type: "password" },
    { key: "company", label: "Company name", placeholder: "PopX Studio", type: "text" },
  ];

  return (
    <div style={{ ...phoneFrame, justifyContent: "space-between" }}>
      <div style={{ padding: "42px 24px 0", flex: 1, overflowY: "auto" }}>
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
            margin: "0 0 28px",
          }}
        >
          Create your
          <br />
          PopX account
        </h1>

        {fields.map(({ key, label, placeholder, type }) => (
          <div key={key} style={inputWrapper}>
            <label style={floatingLabel}>{label}</label>
            <input
              style={inputStyle}
              type={type}
              placeholder={placeholder}
              value={form[key]}
              onChange={set(key)}
            />
          </div>
        ))}

        <div style={{ marginBottom: 32 }}>
          <label
            style={{
              fontSize: 13,
              color: TEXT_DARK,
              fontWeight: 500,
              display: "block",
              marginBottom: 12,
            }}
          >
            Are you an Agency?*
          </label>
          <div style={{ display: "flex", gap: 24 }}>
            {['yes', 'no'].map((val) => (
              <label
                key={val}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 14,
                  color: TEXT_DARK,
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    border: `2px solid ${form.isAgency === val ? PURPLE : "#B0B0B0"}`,
                    backgroundColor: form.isAgency === val ? PURPLE : "transparent",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    transition: "all 0.15s",
                  }}
                  onClick={() => setForm({ ...form, isAgency: val })}
                >
                  {form.isAgency === val && (
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        backgroundColor: "#fff",
                      }}
                    />
                  )}
                </span>
                {val.charAt(0).toUpperCase() + val.slice(1)}
              </label>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 28px 40px" }}>
        <button
          onClick={() => navigate("profile")}
          style={{
            width: "100%",
            padding: "14px",
            backgroundColor: PURPLE,
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontSize: 15,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}
