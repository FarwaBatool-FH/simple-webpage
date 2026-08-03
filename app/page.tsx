export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
        color: "#fff",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>
        Welcome to My First Task
      </h1>
      <p style={{ fontSize: "1.2rem", opacity: 0.9 }}>
        This is my first internship task at Macro Solutions
      </p>
      <div
        style={{
          marginTop: "30px",
          padding: "15px 30px",
          background: "rgba(255,255,255,0.15)",
          borderRadius: "10px",
          fontSize: "1rem",
        }}
      >
        Built with Next.js + NestJS + MySQL
      </div>
    </main>
  );
}