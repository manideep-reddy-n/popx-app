import { BORDER, PURPLE, TEXT_DARK, TEXT_GRAY, phoneFrame } from "./styles";

export default function ProfileScreen() {
  return (
    <div style={{ ...phoneFrame }}>
      <div style={{ padding: "14px 14px 0" }}>
        <button
          onClick={() => window.history.back()}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            padding: 0,
            marginBottom: 10,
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
      </div>
      <div
        style={{
          padding: "12px 28px 20px",
          borderBottom: `1px solid ${BORDER}`,
        }}
      >
        <h2
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: TEXT_DARK,
            margin: "0 0 24px",
          }}
        >
          Account Settings
        </h2>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #c9a96e 0%, #a0785a 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                fontWeight: 700,
                color: "#fff",
                overflow: "hidden",
              }}
            >
              <img
                src="https://i.pravatar.cc/64?img=47"
                alt="Marry Doe"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "50%",
                }}
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>

            <div
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: 20,
                height: 20,
                borderRadius: "50%",
                backgroundColor: PURPLE,
                border: "2px solid #fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <circle cx="5" cy="5" r="1.8" fill="#fff" />
                <path
                  d="M1.5 3.5h1l.8-1h3.4l.8 1H9a.5.5 0 01.5.5v4a.5.5 0 01-.5.5H1a.5.5 0 01-.5-.5v-4A.5.5 0 011.5 3.5z"
                  stroke="#fff"
                  strokeWidth="0.7"
                  fill="none"
                />
              </svg>
            </div>
          </div>

          <div>
            <p
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: TEXT_DARK,
                margin: "0 0 3px",
              }}
            >
              Marry Doe
            </p>
            <p style={{ fontSize: 13, color: TEXT_GRAY, margin: 0 }}>
              Marry@Gmail.Com
            </p>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: "20px 28px",
          borderBottom: `1px dashed ${BORDER}`,
        }}
      >
        <p
          style={{
            fontSize: 13,
            color: TEXT_GRAY,
            lineHeight: 1.65,
            margin: 0,
          }}
        >
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>
      </div>

      <div
        style={{
          flex: 1,
          margin: "0 0",
          border: `1px dashed ${BORDER}`,
          borderTop: "none",
        }}
      />
    </div>
  );
}
