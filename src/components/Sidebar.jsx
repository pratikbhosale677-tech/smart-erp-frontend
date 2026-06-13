import { Link, useLocation, useNavigate } from "react-router-dom";
import { getUserRole, getUsername, removeToken } from "../utils/auth";

// ROLE MENUS (OUTSIDE COMPONENT - CLEAN APPROACH)
const adminMenu = [
    { name: "Dashboard", path: "/dashboard", icon: "📊" },
    { name: "Users", path: "/users", icon: "👤" },
    { name: "Companies", path: "/companies", icon: "🏢" },
    { name: "Departments", path: "/departments", icon: "🏬" },
    { name: "Employees", path: "/employees", icon: "👥" }
];

const userMenu = [
    { name: "Dashboard", path: "/dashboard", icon: "📊" },
    { name: "Employees", path: "/employees", icon: "👥" }
];

function Sidebar() {

    const location = useLocation();
    const navigate = useNavigate();

    const role = getUserRole();
    const username = getUsername();

    // choose menu based on role
    const menu = role === "ADMIN" ? adminMenu : userMenu;

    const logout = () => {
        removeToken();
        navigate("/");
    };

    const menuStyle = (path) => ({
        display: "block",
        padding: "12px 15px",
        marginBottom: "10px",
        borderRadius: "10px",
        textDecoration: "none",
        color: "white",
        backgroundColor:
            location.pathname === path ? "#0d6efd" : "transparent",
        transition: "0.3s"
    });

    return (
        <div
            style={{
                width: "240px",
                height: "100vh",
                background: "linear-gradient(180deg,#1e293b,#0f172a)",
                color: "white",
                padding: "20px",
                position: "fixed",
                left: 0,
                top: 0,
                boxShadow: "4px 0 10px rgba(0,0,0,0.2)"
            }}
        >
            {/* HEADER */}
            <h3 className="text-center mb-3">Smart ERP</h3>

            {/* USER INFO */}
            <div style={{ marginBottom: "20px", textAlign: "center" }}>
                <div style={{ fontWeight: "bold" }}>{username}</div>
                <div style={{ fontSize: "12px", color: "#94a3b8" }}>
                    {role}
                </div>
            </div>

            {/* MENU */}
            {menu.map((item, index) => (
                <Link
                    key={index}
                    to={item.path}
                    style={menuStyle(item.path)}
                >
                    {item.icon} {item.name}
                </Link>
            ))}

            {/* LOGOUT */}
            <button
                className="btn btn-danger w-100 mt-5"
                onClick={logout}
            >
                Logout
            </button>
        </div>
    );
}

export default Sidebar;