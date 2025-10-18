import { Link } from "react-router-dom";
export default function NavBar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px" }}>
      <Link to="/">Inicio</Link>
      <Link to="/sobre">Sobre</Link>
    </nav>
  );
}

