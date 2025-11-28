// Login.jsx
import { useAuth } from "./AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login();                 // mark user as logged in
    navigate("/dashboard");  // go to dashboard
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Student Portal Login</h2>

      <button onClick={handleLogin} style={{ marginTop: 10 }}>
        Login
      </button>
    </div>
  );
};

export default Login;
