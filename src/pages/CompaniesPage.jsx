import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import {
    getCompanies,
    createCompany,
    updateCompany,
    deleteCompany
} from "../services/companyApi";

function CompaniesPage() {

    const [companies, setCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [editingCompanyId, setEditingCompanyId] = useState(null);

    const [company, setCompany] = useState({
        companyCode: "",
        companyName: "",
        address: "",
        email: "",
        phone: "",
        active: true
    });

    useEffect(() => {
        loadCompanies();
    }, []);

    const loadCompanies = async () => {
        try {
            const data = await getCompanies();
            setCompanies(data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSaveCompany = async () => {

        if (
            !company.companyCode ||
            !company.companyName ||
            !company.email
        ) {
            alert("Please fill required fields");
            return;
        }

        try {

            if (editingCompanyId) {

                await updateCompany(
                    editingCompanyId,
                    company
                );

                alert("Company updated successfully");

            } else {

                await createCompany(company);

                alert("Company created successfully");
            }

            setCompany({
                companyCode: "",
                companyName: "",
                address: "",
                email: "",
                phone: "",
                active: true
            });

            setEditingCompanyId(null);
            setShowModal(false);

            loadCompanies();

        } catch (error) {

            console.error(error);

            alert("Operation failed");
        }
    };

    const handleEdit = (c) => {

        setEditingCompanyId(c.id);

        setCompany({
            companyCode: c.companyCode || "",
            companyName: c.companyName || "",
            address: c.address || "",
            email: c.email || "",
            phone: c.phone || "",
            active: c.active
        });

        setShowModal(true);
    };

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm("Delete company?");

        if (!confirmDelete) return;

        try {

            await deleteCompany(id);

            alert("Company deleted");

            loadCompanies();

        } catch (error) {

            console.error(error);
        }
    };

    const filteredCompanies =
        companies.filter(c =>

            (c.companyName || "")
                .toLowerCase()
                .includes(search.toLowerCase())

            ||

            (c.companyCode || "")
                .toLowerCase()
                .includes(search.toLowerCase())
        );

    if (loading) {
        return <h3 className="m-5">Loading Companies...</h3>;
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

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <div>
                        <h2 className="fw-bold">
                            Companies Management
                        </h2>

                        <p className="text-secondary mb-0">
                            Manage company records
                        </p>
                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={() => {

                            setEditingCompanyId(null);

                            setCompany({
                                companyCode: "",
                                companyName: "",
                                address: "",
                                email: "",
                                phone: "",
                                active: true
                            });

                            setShowModal(true);
                        }}
                    >
                        + Add Company
                    </button>

                </div>

                <div className="card shadow-sm border-0">

                    <div className="card-body">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="🔍 Search Companies..."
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

                            <h4 className="mb-0">
                                Companies
                            </h4>

                            <span className="badge bg-primary">
                                {filteredCompanies.length} Companies
                            </span>

                        </div>

                        <table className="table table-hover align-middle">

                            <thead className="table-dark">

                            <tr>
                                <th>ID</th>
                                <th>Code</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>

                            </thead>

                            <tbody>

                            {filteredCompanies.length > 0 ? (

                                filteredCompanies.map(c => (

                                    <tr key={c.id}>

                                        <td>{c.id}</td>
                                        <td>{c.companyCode}</td>
                                        <td>{c.companyName}</td>
                                        <td>{c.email}</td>
                                        <td>{c.phone}</td>

                                        <td>

                                            <span
                                                className={
                                                    c.active
                                                        ? "badge bg-success"
                                                        : "badge bg-danger"
                                                }
                                            >
                                                {c.active
                                                    ? "ACTIVE"
                                                    : "INACTIVE"}
                                            </span>

                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-warning btn-sm me-2"
                                                onClick={() =>
                                                    handleEdit(c)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    handleDelete(c.id)
                                                }
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>

                                    <td
                                        colSpan="7"
                                        className="text-center"
                                    >
                                        No Companies Found
                                    </td>

                                </tr>

                            )}

                            </tbody>

                        </table>

                    </div>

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
                                width: "600px",
                                margin: "60px auto"
                            }}
                        >

                            <div className="card-body">

                                <h4 className="mb-4">

                                    {editingCompanyId
                                        ? "Edit Company"
                                        : "Add Company"}

                                </h4>

                                <input
                                    className="form-control mb-3"
                                    placeholder="Company Code"
                                    value={company.companyCode}
                                    onChange={(e) =>
                                        setCompany({
                                            ...company,
                                            companyCode:
                                                e.target.value
                                        })
                                    }
                                />

                                <input
                                    className="form-control mb-3"
                                    placeholder="Company Name"
                                    value={company.companyName}
                                    onChange={(e) =>
                                        setCompany({
                                            ...company,
                                            companyName:
                                                e.target.value
                                        })
                                    }
                                />

                                <input
                                    className="form-control mb-3"
                                    placeholder="Address"
                                    value={company.address}
                                    onChange={(e) =>
                                        setCompany({
                                            ...company,
                                            address:
                                                e.target.value
                                        })
                                    }
                                />

                                <input
                                    className="form-control mb-3"
                                    placeholder="Email"
                                    value={company.email}
                                    onChange={(e) =>
                                        setCompany({
                                            ...company,
                                            email:
                                                e.target.value
                                        })
                                    }
                                />

                                <input
                                    className="form-control mb-3"
                                    placeholder="Phone"
                                    value={company.phone}
                                    onChange={(e) =>
                                        setCompany({
                                            ...company,
                                            phone:
                                                e.target.value
                                        })
                                    }
                                />

                                <select
                                    className="form-select mb-3"
                                    value={company.active}
                                    onChange={(e) =>
                                        setCompany({
                                            ...company,
                                            active:
                                                e.target.value === "true"
                                        })
                                    }
                                >
                                    <option value="true">
                                        ACTIVE
                                    </option>

                                    <option value="false">
                                        INACTIVE
                                    </option>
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
                                        onClick={
                                            handleSaveCompany
                                        }
                                    >
                                        {editingCompanyId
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

export default CompaniesPage;