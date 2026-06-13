import { useEffect, useState } from "react";
import { getDashboardStats, getUsers } from "../services/api";
import Sidebar from "../components/Sidebar";

function DashboardPage() {

    const [stats, setStats] = useState({
        totalCompanies: 0,
        totalEmployees: 0,
        activeCompanies: 0
    });

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {

        if (!token) {
            window.location.href = "/";
            return;
        }

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const statsData = await getDashboardStats();
            setStats(statsData);

            const usersData = await getUsers();
         

            if (usersData.data) {
                setUsers(usersData.data);
            } else {
                setUsers([]);
            }

        } catch (error) {

            console.error("Dashboard Error:", error);

        } finally {

            setLoading(false);

        }
    };

    const filteredUsers = users.filter(user =>
        (user.username || "")
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        (user.email || "")
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    if (loading) {
        return <h3 className="m-5">Loading...</h3>;
    }

    return (
        <>
            <Sidebar />

            <div
                className="p-4"
                style={{
                    marginLeft: "240px",
                    minHeight: "100vh",
                    backgroundColor: "#f8f9fa"
                }}
            >

                {/* HEADER */}

                <div className="mb-4">
                    <h2 className="fw-bold text-dark">
                        Welcome to Smart ERP
                    </h2>

                    <p className="text-secondary">
                        Manage Users, Companies and Employees
                    </p>
                </div>

                {/* DASHBOARD CARDS */}

                <div className="row">

                    <div className="col-md-4 mb-3">
                        <div
                            className="card shadow border-0 h-100"
                            style={{ borderRadius: "18px" }}
                        >
                            <div className="card-body text-center">

                                <h5 className="text-muted">
                                    Total Companies
                                </h5>

                                <h1 className="fw-bold text-primary">
                                    {stats.totalCompanies}
                                </h1>

                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 mb-3">
                        <div
                            className="card shadow border-0 h-100"
                            style={{ borderRadius: "18px" }}
                        >
                            <div className="card-body text-center">

                                <h5 className="text-muted">
                                    Total Employees
                                </h5>

                                <h1 className="fw-bold text-success">
                                    {stats.totalEmployees}
                                </h1>

                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 mb-3">
                        <div
                            className="card shadow border-0 h-100"
                            style={{ borderRadius: "18px" }}
                        >
                            <div className="card-body text-center">

                                <h5 className="text-muted">
                                    Active Companies
                                </h5>

                                <h1 className="fw-bold text-warning">
                                    {stats.activeCompanies}
                                </h1>

                            </div>
                        </div>
                    </div>

                </div>

                {/* SEARCH */}

                <div className="card shadow-sm border-0 mt-4">
                    <div className="card-body">

                        <input
                            className="form-control"
                            placeholder="🔍 Search Users..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>
                </div>

                {/* USERS TABLE */}

                <div className="card shadow border-0 mt-4">

                    <div className="card-body">

                        <div className="d-flex justify-content-between align-items-center mb-3">

                            <h4 className="mb-0">
                                Users
                            </h4>

                            <span className="badge bg-primary">
                                {filteredUsers.length} Users
                            </span>

                        </div>

                        <table className="table table-hover align-middle">

                            <thead className="table-dark">
                                <tr>
                                    <th>ID</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredUsers.length > 0 ? (

                                    filteredUsers.map(user => (

                                        <tr key={user.id}>
                                            <td>{user.id}</td>
                                            <td>{user.username}</td>
                                            <td>{user.email}</td>
                                            <td>{user.role}</td>
                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td
                                            colSpan="4"
                                            className="text-center"
                                        >
                                            No users found
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>
        </>
    );
}

export default DashboardPage;   