import { useAuth } from "../Context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
export function NavBar(){
    const navigate = useNavigate()
    const {user, logout} = useAuth();
    async function handleLogout(){
        await logout();
        navigate('/')
    }

    return(
        <div className="navbar-container">
        <h1>Student Announcement Panel</h1>
        {user &&
        <div className="navigation-container">
            <nav className="navigation">
            <Link className="nav-link" to="/dashboard">Dashboard</Link>
            <Link className="nav-link" to="/updates">Updates</Link>
            <Link className="nav-link" to="/placements">Placements</Link>
                {user.role === "admin" && (
              <Link className="nav-link" to="/admin/manage-users">
                Manage Users
              </Link>
            )}
        </nav>
        <div className="logout-container">
           
        <button type="button" onClick={handleLogout} >
             <img src="/assets/logout.png" alt="logout-image" /> Logout</button>
        </div>
        </div>
        }
           </div>

    )
}