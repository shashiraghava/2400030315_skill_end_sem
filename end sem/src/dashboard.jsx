// Dashboard.jsx
import { useAuth } from "./AuthContext";

const Dashboard = () => {
  const { logout } = useAuth();

  return (
    <div style={{ padding: 20 }}>
      <h1>Welcome to Student Dashboard</h1>

      <p>You are now logged in.</p>

      <button onClick={logout} style={{ marginTop: 10 }}>
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
