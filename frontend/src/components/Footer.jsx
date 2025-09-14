export default function Footer() {
  return (
    <footer style={{ marginTop: "2rem", padding: "1rem", background: "#eee", textAlign: "center" }}>
      <p>© {new Date().getFullYear()} Movie Review Platform</p>
    </footer>
  );
}
