import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import {
    getEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee
} from "../services/employeeApi";
import { getUserRole } from "../utils/auth";

function EmployeesPage() {

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const role = getUserRole();

    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);

    const [editingId, setEditingId] = useState(null);

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        address: "",
        mobileNo: "",
        experience: "",
        qualification: ""
    });

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {

        try {

            const data = await getEmployees();

            setEmployees(data || []);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }
    };

    const handleSave = async () => {

        if (
            !employee.name ||
            !employee.email ||
            !employee.address ||
            !employee.mobileNo ||
            !employee.experience ||
            !employee.qualification
        ) {
            alert("Please fill all fields");
            return;
        }

        try {

            if (editingId) {

                await updateEmployee(
                    editingId,
                    employee
                );

                alert("Employee updated successfully");

            } else {

                await createEmployee(employee);

                alert("Employee created successfully");
            }

            setShowModal(false);

            setEditingId(null);

            setEmployee({
                name: "",
                email: "",
                address: "",
                mobileNo: "",
                experience: "",
                qualification: ""
            });

            loadEmployees();

        } catch (error) {

            console.error(error);

            alert("Operation failed");
        }
    };

    const handleEdit = (emp) => {

        setEditingId(emp.id);

        setEmployee({
            name: emp.name || "",
            email: emp.email || "",
            address: emp.address || "",
            mobileNo: emp.mobileNo || "",
            experience: emp.experience || "",
            qualification: emp.qualification || ""
        });

        setShowModal(true);
    };

    const filteredEmployees = employees.filter(emp =>

        (emp.name || "")
            .toLowerCase()
            .includes(search.toLowerCase())

        ||

        (emp.email || "")
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    if (loading) {

        return (
            <>
                <Sidebar />
                <h3 className="m-5">
                    Loading Employees...
                </h3>
            </>
        );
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

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>
                        <h2 className="fw-bold">
                            Employees Management
                        </h2>

                        <p className="text-secondary mb-0">
                            Manage employee records
                        </p>
                    </div>

                  {role === "ADMIN" && (
    <button
        className="btn btn-success"
        onClick={() => {

            setEditingId(null);

            setEmployee({
                name: "",
                email: "",
                address: "",
                mobileNo: "",
                experience: "",
                qualification: ""
            });

            setShowModal(true);
        }}
    >
        + Add Employee
    </button>
)}

                </div>

                {/* SEARCH */}

                <div className="card shadow-sm border-0">

                    <div className="card-body">

                        <input
                            className="form-control"
                            placeholder="🔍 Search Employees..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>

                </div>

                {/* TABLE */}

                <div className="card shadow border-0 mt-4">

                    <div className="card-body">

                        <div className="d-flex justify-content-between align-items-center mb-3">

                            <h4 className="mb-0 fw-bold">
                                Employee Management
                            </h4>

                            <span className="badge bg-success">
                                {filteredEmployees.length} Employees
                            </span>

                        </div>

                        <table className="table table-hover align-middle">

                            <thead className="table-dark">

                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Mobile</th>
                                    <th>Experience</th>
                                    <th>Qualification</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {filteredEmployees.length > 0 ? (

                                    filteredEmployees.map(emp => (

                                        <tr key={emp.id}>

                                            <td>{emp.id}</td>

                                            <td>{emp.name}</td>

                                            <td>{emp.email}</td>

                                            <td>{emp.mobileNo}</td>

                                            <td>
                                                <span className="badge bg-secondary">
                                                    {emp.experience} Years
                                                </span>
                                            </td>

                                            <td>
                                                <span className="badge bg-info">
                                                    {emp.qualification}
                                                </span>
                                            </td>

                                           <td>

                                                {role === "ADMIN" && (
                                                    <>
                                                        <button
                                                            className="btn btn-warning btn-sm me-2"
                                                            onClick={() =>
                                                                handleEdit(emp)
                                                            }
                                                        >
                                                            Edit
                                                        </button>

                                                        <button
                                                            className="btn btn-danger btn-sm"
                                                            onClick={async () => {

                                                                const confirmDelete =
                                                                    window.confirm(
                                                                        `Delete ${emp.name}?`
                                                                    );

                                                                if (!confirmDelete)
                                                                    return;

                                                                try {

                                                                    await deleteEmployee(emp.id);

                                                                    alert("Employee deleted");

                                                                    loadEmployees();

                                                                } catch (error) {

                                                                    console.error(error);

                                                                    alert("Delete failed");
                                                                }
                                                            }}
                                                        >
                                                            Delete
                                                        </button>
                                                    </>
                                                )}

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="7"
                                            className="text-center"
                                        >
                                            No Employees Found
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

                {/* MODAL */}

             {showModal && role === "ADMIN" && (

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
                                width: "600px",
                                margin: "50px auto"
                            }}
                        >

                            <div className="card-body">

                                <h4 className="mb-4">

                                    {editingId
                                        ? "Edit Employee"
                                        : "Add Employee"}

                                </h4>

                                <input
                                    className="form-control mb-3"
                                    placeholder="Name"
                                    value={employee.name}
                                    onChange={(e) =>
                                        setEmployee({
                                            ...employee,
                                            name: e.target.value
                                        })
                                    }
                                />

                                <input
                                    className="form-control mb-3"
                                    placeholder="Email"
                                    value={employee.email}
                                    onChange={(e) =>
                                        setEmployee({
                                            ...employee,
                                            email: e.target.value
                                        })
                                    }
                                />

                                <input
                                    className="form-control mb-3"
                                    placeholder="Address"
                                    value={employee.address}
                                    onChange={(e) =>
                                        setEmployee({
                                            ...employee,
                                            address: e.target.value
                                        })
                                    }
                                />

                                <input
                                    className="form-control mb-3"
                                    placeholder="Mobile Number"
                                    value={employee.mobileNo}
                                    onChange={(e) =>
                                        setEmployee({
                                            ...employee,
                                            mobileNo: e.target.value
                                        })
                                    }
                                />

                                <input
                                    type="number"
                                    className="form-control mb-3"
                                    placeholder="Experience"
                                    value={employee.experience}
                                    onChange={(e) =>
                                        setEmployee({
                                            ...employee,
                                            experience: e.target.value
                                        })
                                    }
                                />

                                <input
                                    className="form-control mb-3"
                                    placeholder="Qualification"
                                    value={employee.qualification}
                                    onChange={(e) =>
                                        setEmployee({
                                            ...employee,
                                            qualification: e.target.value
                                        })
                                    }
                                />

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
                                        className="btn btn-success"
                                        onClick={handleSave}
                                    >
                                        {editingId
                                            ? "Update"
                                            : "Save"}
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

export default EmployeesPage;