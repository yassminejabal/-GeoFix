import { useNavigate } from "react-router-dom";
import "./Landing.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <main className="landing-page">
      <button
        className="landing-btn"
        type="button"
        aria-label="Se connecter"
        onClick={() => navigate("/login")}
      />
    </main>
  );
}
