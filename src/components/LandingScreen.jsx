import { PURPLE, PURPLE_LIGHT, TEXT_DARK, TEXT_GRAY, phoneFrame } from "./styles";

export default function LandingScreen({ navigate }) {
  return (
    <div style={{ ...phoneFrame, justifyContent: "flex-end" }}>
      <div style={{ padding: "0 32px 48px" }}>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: TEXT_DARK,
            margin: "0 0 12px",
            lineHeight: 1.25,
          }}
        >
          Welcome to PopX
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

        <button
          onClick={() => navigate("signup")}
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
            marginBottom: 12,
          }}
        >
          Create Account
        </button>

        <button
          onClick={() => navigate("login")}
          style={{
            width: "100%",
            padding: "14px",
            backgroundColor: PURPLE_LIGHT,
            color: PURPLE,
            border: "none",
            borderRadius: 6,
            fontSize: 15,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}
