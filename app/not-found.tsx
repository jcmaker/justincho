import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#121212",
          color: "#ededed",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ textAlign: "center", padding: 24 }}>
          <h1 style={{ fontSize: 28, marginBottom: 8 }}>404</h1>
          <p style={{ color: "#999", marginBottom: 20 }}>Page not found</p>
          <Link href="/en" style={{ color: "#ededed" }}>
            Back to home
          </Link>
        </div>
      </body>
    </html>
  );
}
