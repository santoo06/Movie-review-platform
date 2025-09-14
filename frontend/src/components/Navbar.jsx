import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, token, logout } = useAuth();

  return (
    <nav style={{ padding: "1rem", background: "#222", color: "white" }}>
      <Link to="/" style={{ marginRight: "1rem", color: "white" }}>
        Home
      </Link>

      {token ? (
        <>
          <Link to="/profile" style={{ marginRight: "1rem", color: "white" }}>
            Profile
          </Link>
          <button
            onClick={logout}
            style={{ background: "red", color: "white", marginLeft: "1rem" }}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ marginRight: "1rem", color: "white" }}>
            Login
          </Link>
          <Link to="/register" style={{ marginRight: "1rem", color: "white" }}>
            Register
          </Link>
        </>
      )}
    </nav>
  );
}
