"use client";

// Last-resort boundary: replaces the root layout, so it must render its own
// <html>/<body> and cannot rely on fonts, theme or global CSS.
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Georgia, serif",
          background: "#F7F5F1",
          color: "#111110",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div>
          <h1 style={{ fontStyle: "italic", fontWeight: 400, fontSize: "2.25rem", margin: 0 }}>
            SL by HAMMAH
          </h1>
          <p style={{ marginTop: "1rem" }}>Something went wrong. Please try again.</p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "1.5rem",
              padding: "0.75rem 1.5rem",
              border: "none",
              borderRadius: "6px",
              background: "#79583A",
              color: "#fff",
              cursor: "pointer",
              fontSize: "0.875rem",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
