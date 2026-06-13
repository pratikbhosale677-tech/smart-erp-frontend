import { useEffect, useState } from "react";
import {
    getDepartments,
    createDepartment,
    updateDepartment,
    deleteDepartment
} from "../services/departmentApi";
import Sidebar from "../components/Sidebar";



const DepartmentsPage = () => {

    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        code: ""
    });

    const [editId, setEditId] = useState(null);

    // LOAD
    const loadDepartments = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getDepartments();
            setDepartments(data);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDepartments();
    }, []);

    // INPUT CHANGE
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // CREATE
    const handleCreate = async () => {
        try {
            await createDepartment(formData);

            setFormData({ name: "", code: "" });

            loadDepartments();
        } catch (err) {
            alert(err.message);
        }
    };

    // EDIT CLICK
    const handleEdit = (dept) => {
        setFormData({
            name: dept.name,
            code: dept.code
        });

        setEditId(dept.id);
    };

    // UPDATE
    const handleUpdate = async () => {
        try {
            await updateDepartment(editId, formData);

            setEditId(null);
            setFormData({ name: "", code: "" });

            loadDepartments();
        } catch (err) {
            alert(err.message);
        }
    };

    // DELETE
    const handleDelete = async (id) => {
        try {
            await deleteDepartment(id);
            loadDepartments();
        } catch (err) {
            alert(err.message);
        }
    };

   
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

            {loading && <h4>Loading departments...</h4>}

            {error && <h4 style={{ color: "red" }}>{error}</h4>}

            {/* FORM */}
            <div className="card p-3 mb-3">
                <h5>{editId ? "Update Department" : "Add Department"}</h5>

                <input
                    className="form-control mb-2"
                    name="name"
                    placeholder="Department Name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-2"
                    name="code"
                    placeholder="Department Code"
                    value={formData.code}
                    onChange={handleChange}
                />

                {editId ? (
                    <button className="btn btn-primary" onClick={handleUpdate}>
                        Update
                    </button>
                ) : (
                    <button className="btn btn-success" onClick={handleCreate}>
                        Save
                    </button>
                )}
            </div>

            {/* TABLE */}
            <table className="table table-striped table-hover">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Department Name</th>
                        <th>Code</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {departments.map((dept) => (
                        <tr key={dept.id}>
                            <td>{dept.id}</td>
                            <td>{dept.name}</td>
                            <td>{dept.code}</td>

                            <td>
                                <button
                                    className="btn btn-sm btn-warning me-2"
                                    onClick={() => handleEdit(dept)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-sm btn-danger"
                                    onClick={() => handleDelete(dept.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    </>
);
};

export default DepartmentsPage;