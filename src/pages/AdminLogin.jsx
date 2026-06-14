import { useNavigate } from "react-router-dom";
import "./Register.css";

function AdminLogin() {
  const navigate = useNavigate();

  function handleAdminLogin(event) {
    event.preventDefault();
    navigate("/admin-dashboard");
  }

  return (
    <div className="register-container">
      <h2>Admin Login</h2>

      <form className="register-form" onSubmit={handleAdminLogin}>
        <input type="email" placeholder="Admin Email" required />
        <input type="password" placeholder="Admin Password" required />
        <button type="submit">Login as Admin</button>
      </form>
    </div>
  );
}

export default AdminLogin;