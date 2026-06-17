import { useState } from "react";
import LandingScreen from "./components/LandingScreen";
import LoginScreen from "./components/LoginScreen";
import SignupScreen from "./components/SignupScreen";
import ProfileScreen from "./components/ProfileScreen";
import { BG_SCREEN, BG_WHITE, TEXT_DARK } from "./components/styles";

export default function App() {
  const [screen, setScreen] = useState("landing");

  const navigate = (to) => setScreen(to);

  const renderScreen = () => {
    switch (screen) {
      case "landing":
        return <LandingScreen navigate={navigate} />;
      case "login":
        return <LoginScreen navigate={navigate} />;
      case "signup":
        return <SignupScreen navigate={navigate} />;
      case "profile":
        return <ProfileScreen />;
      default:
        return <LandingScreen navigate={navigate} />;
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: BG_SCREEN,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "8px 0",
      }}
    >
      <div
        style={{
          boxShadow:
            "0 0 0 10px #1a1a1a, 0 0 0 12px #333, 0 24px 64px rgba(0,0,0,0.28)",
          borderRadius: 28,
          overflow: "hidden",
          position: "relative",
          width: 340,
        }}
      >
        <div
          style={{
            backgroundColor: BG_WHITE,
            padding: "12px 24px 8px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 12,
            fontWeight: 600,
            color: TEXT_DARK,
          }}
        >
          <span>9:41</span>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <svg width="16" height="12" viewBox="0 0 16 12" fill={TEXT_DARK}>
              <rect x="0" y="4" width="3" height="8" rx="0.5" />
              <rect x="4.5" y="2.5" width="3" height="9.5" rx="0.5" />
              <rect x="9" y="0.5" width="3" height="11.5" rx="0.5" />
              <rect x="13.5" y="0" width="2.5" height="12" rx="0.5" opacity="0.3" />
            </svg>
            <svg width="16" height="12" viewBox="0 0 16 12" fill={TEXT_DARK}>
              <path d="M8 2C5.6 2 3.5 3 2 4.6L0.5 3C2.4 1.1 5.1 0 8 0s5.6 1.1 7.5 3L14 4.6C12.5 3 10.4 2 8 2z" />
              <path d="M8 5.5c-1.4 0-2.7.6-3.6 1.5L3 5.5C4.3 4.2 6 3.5 8 3.5s3.7.7 5 2l-1.4 1.5C10.7 6.1 9.4 5.5 8 5.5z" />
              <circle cx="8" cy="10" r="2" />
            </svg>
            <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
              <rect x="0.5" y="0.5" width="21" height="11" rx="2.5" stroke={TEXT_DARK} strokeOpacity="0.35" />
              <rect x="2" y="2" width="17" height="8" rx="1.5" fill={TEXT_DARK} />
              <path d="M23 4v4a2 2 0 000-4z" fill={TEXT_DARK} fillOpacity="0.4" />
            </svg>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 120,
            height: 28,
            backgroundColor: "#1a1a1a",
            borderRadius: "0 0 18px 18px",
            zIndex: 10,
          }}
        />

        <div style={{ backgroundColor: BG_WHITE, minHeight: 720 }}>
          {renderScreen()}
        </div>

        <div
          style={{
            backgroundColor: BG_WHITE,
            padding: "12px 0 20px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 120,
              height: 5,
              backgroundColor: "#1a1a1a",
              borderRadius: 3,
            }}
          />
        </div>
      </div>
    </div>
  );
}
