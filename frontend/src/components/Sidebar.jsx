import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Sidebar.css";

function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate("/", { replace: true }); };
  return (
    <aside className="app-sidebar">
      <h2>Expense Tracker</h2>
      {user && <p className="sidebar-user">{user.fullName}</p>}
      <nav>
        <NavLink to="/dashboard">🏠 Dashboard</NavLink>
        <NavLink to="/income">💰 Income</NavLink>
        <NavLink to="/expense">💸 Expenses</NavLink>
        <NavLink to="/transactions">📋 Transactions</NavLink>
        <NavLink to="/budget">🎯 Budget</NavLink>
      </nav>
      <div className="app-sidebar-bottom">
        <button type="button" className="sidebar-logout" onClick={handleLogout}>↪ Logout</button>
      </div>
    </aside>
  );
}
export default Sidebar;
