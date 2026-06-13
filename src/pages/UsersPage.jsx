import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import {getUsersPaged,createUser,updateUser,deleteUser } from "../services/api";
function UsersPage() {

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
const [totalPages, setTotalPages] = useState(0);

    const [showModal, setShowModal] = useState(false);
    const [editingUserId, setEditingUserId] = useState(null);

const [newUser, setNewUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "USER"
});

  useEffect(() => {
    loadUsers();
}, [page]);

   const loadUsers = async () => {

    try {

        const response =
            await getUsersPaged(page, 5);

        if (response.data) {

            setUsers(
                response.data.content
            );

            setTotalPages(
                response.data.totalPages
            );
        }

    } catch (error) {

        console.error(error);

    } finally {

        setLoading(false);

    }
};

    
    const handleCreateUser = async () => {

    if (!newUser.username.trim()) {
        alert("Username is required");
        return;
    }

    if (!newUser.email.trim()) {
        alert("Email is required");
        return;
    }

    if (!newUser.email.includes("@")) {
        alert("Enter valid email");
        return;
    }

    if (!newUser.password.trim()) {
        alert("Password is required");
        return;
    }

    if (newUser.password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    try {

        await createUser(newUser);

        alert("User created successfully");

        setShowModal(false);

        setNewUser({
            username: "",
            email: "",
            password: "",
            role: "USER"
        });

        loadUsers();

    } catch (error) {

        console.error(error);

        alert("Failed to create user");
    }
};
const handleUpdateUser = async () => {

    if (!newUser.username.trim()) {
        alert("Username is required");
        return;
    }

    if (!newUser.email.trim()) {
        alert("Email is required");
        return;
    }

    if (!newUser.email.includes("@")) {
        alert("Enter valid email");
        return;
    }

    try {

        await updateUser(
            editingUserId,
            newUser
        );

        alert("User updated successfully");

        setShowModal(false);

        setEditingUserId(null);

        setNewUser({
            username: "",
            email: "",
            password: "",
            role: "USER"
        });

        loadUsers();

    } catch (error) {

        console.error(error);

        alert("Failed to update user");
    }
};
const handleEditClick = (user) => {

    setEditingUserId(user.id);

    setNewUser({
        username: user.username || "",
        email: user.email || "",
        password: "",
        role: user.role || "USER"
    });

    setShowModal(true);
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
        return <h3 className="m-5">Loading Users...</h3>;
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

                {/* Page Header */}

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>
                        <h2 className="fw-bold">
                            Users Management
                        </h2>

                        <p className="text-secondary mb-0">
                            Manage application users
                        </p>
                    </div>

                <button
                    className="btn btn-primary"
                   onClick={() => {

    setEditingUserId(null);

    setNewUser({
        username: "",
        email: "",
        password: "",
        role: "USER"
    });

    setShowModal(true);
}}
                >
                    + Add User
                </button>

                </div>

                {/* Search */}

                <div className="card shadow-sm border-0">

                    <div className="card-body">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="🔍 Search users..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>

              </div>



<div className="card shadow border-0 mt-4">

                    <div className="card-body">

                        <div className="d-flex justify-content-between align-items-center mb-3">

                           <h4 className="mb-0 fw-bold">
                                User Management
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
                                    <th>Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {filteredUsers.length > 0 ? (

                                    filteredUsers.map(user => (

                                        <tr key={user.id}>

                                            <td>{user.id}</td>

                                            <td>{user.username}</td>

                                            <td>
                                                {user.email || "-"}
                                            </td>

                                           <td>

                                            <span
                                                className={
                                                    user.role === "ADMIN"
                                                        ? "badge bg-danger"
                                                        : "badge bg-primary"
                                                }
                                            >
                                                {user.role}
                                            </span>

                                        </td>

                                           <td>

                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() => handleEditClick(user)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={async () => {

                                                const confirmDelete =
                                                    window.confirm(
                                                        `Delete ${user.username}?`
                                                    );

                                                if (!confirmDelete) return;

                                                try {

                                                    await deleteUser(user.id);

                                                    alert("User deleted successfully");

                                                    loadUsers();

                                                } catch (error) {

                                                    console.error(error);

                                                    alert("Failed to delete user");
                                                }
                                            }}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="5"
                                            className="text-center"
                                        >
                                            No Users Found
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>
                <div className="d-flex justify-content-center mt-4">

    <button
        className="btn btn-outline-primary me-2"
        disabled={page === 0}
        onClick={() => setPage(page - 1)}
    >
        Previous
    </button>

    <span className="align-self-center fw-bold">
        Page {page + 1} / {totalPages}
    </span>

    <button
        className="btn btn-outline-primary ms-2"
        disabled={page + 1 >= totalPages}
        onClick={() => setPage(page + 1)}
    >
        Next
    </button>

</div>
{showModal && (

    <div
        className="position-fixed top-0 start-0 w-100 h-100"
        style={{
            backgroundColor: "rgba(0,0,0,0.5)",
            zIndex: 1050
        }}
    >

        <div
            className="card shadow"
            style={{
                width: "500px",
                margin: "80px auto"
            }}
        >

            <div className="card-body">

               <h4 className="mb-4">
                {editingUserId ? "Edit User" : "Add User"}
            </h4>

                <input
                  required
                    className="form-control mb-3"
                    placeholder="Username"
                    value={newUser.username}
                    onChange={(e) =>
                        setNewUser({
                            ...newUser,
                            username: e.target.value
                        })
                    }
                />

                <input
                 type="email"
                 required
                    className="form-control mb-3"
                    placeholder="Email"
                    value={newUser.email}
                    onChange={(e) =>
                        setNewUser({
                            ...newUser,
                            email: e.target.value
                        })
                    }
                />

                <input
                    type="password"
                      minLength="6"
                    className="form-control mb-3"
                    placeholder="Password"
                    value={newUser.password}
                    onChange={(e) =>
                        setNewUser({
                            ...newUser,
                            password: e.target.value
                        })
                    }
                />

                <select
                    className="form-select mb-3"
                    value={newUser.role}
                    onChange={(e) =>
                        setNewUser({
                            ...newUser,
                            role: e.target.value
                        })
                    }
                >
                    <option value="USER">USER</option>
                    <option value="ADMIN">ADMIN</option>
                </select>

                <div className="text-end">

                    <button
                        className="btn btn-secondary me-2"
                        onClick={() =>
                            setShowModal(false)
                        }
                    >
                        Cancel
                    </button>
                  <button
    className="btn btn-primary"
    disabled={
        !newUser.username ||
        !newUser.email ||
        (!editingUserId && !newUser.password)
    }
    onClick={
        editingUserId
            ? handleUpdateUser
            : handleCreateUser
    }
>
                        {editingUserId ? "Update" : "Save"}
                    </button>

                </div>

            </div>

        </div>

    </div>

)}
            </div>
        </>
    );
}

export default UsersPage;