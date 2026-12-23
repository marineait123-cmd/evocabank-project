import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGoogleLogin = async () => {
    if (loading) return;

    try {
      setLoading(true);
      setError("");

      const result = await signInWithPopup(auth, googleProvider);

      if (result.user) {
        navigate("/");
      }
    } catch (err) {
      console.error("Google login error:", err);

      if (err.code === "auth/popup-closed-by-user") {
        setError("Մուտքի պատուհանը փակվել է։ Փորձեք կրկին։");
      } else if (err.code === "auth/popup-blocked") {
        setError("Բրաուզերը արգելափակել է մուտքի պատուհանը։");
      } else {
        setError("Մուտքը չհաջողվեց։ Փորձեք կրկին։");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <Link to="/" className="login-logo">
          evoca<span>bank</span>
        </Link>

        <div className="login-welcome">
          <span>ԲԱՐԻ ԳԱԼՈՒՍՏ EVOCABANK</span>
          <h1>Ձեր ֆինանսները՝ մեկ հարթակում։</h1>
          <p>
            Մուտք գործեք և օգտվեք բանկային ծառայությունների
            լայն հնարավորություններից։
          </p>
        </div>

        <div className="login-bottom">© 2026 Evocabank</div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-icon">E</div>
          <h2>Մուտք գործել</h2>

          <p className="login-description">
            Մուտք գործեք Ձեր Google հաշվի միջոցով։
          </p>

          <button
            type="button"
            className="google-login-btn"
            onClick={handleGoogleLogin}
            disabled={loading}
            aria-label="Մուտք գործել Google հաշվի միջոցով"
          >
            <span className="google-icon">G</span>
            {loading ? "Մուտք է գործում..." : "Շարունակել Google-ով"}
          </button>

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <div className="login-divider">
            <span>Ապահով մուտք</span>
          </div>

          <p className="login-security">
            Ձեր մուտքն իրականացվում է Google-ի
            նույնականացման համակարգի միջոցով։
          </p>

          <Link to="/" className="back-home">
            ← Վերադառնալ գլխավոր էջ
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
