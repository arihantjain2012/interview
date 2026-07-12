import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";



function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };

    return (
        <div>
            <h1>Dashboard</h1>
            <p>Logged in as: {user.email}</p>
            <p><Link to="/interview">Start a practice interview</Link></p>

            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}

export default Dashboard;
