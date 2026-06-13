const BASE_URL = "http://localhost:8080";

const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    return {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
    };
};

// GET ALL
export const getDepartments = async () => {
    const res = await fetch(`${BASE_URL}/api/departments`, {
        headers: getAuthHeaders()
    });

    if (!res.ok) throw new Error("Failed to fetch departments");

    return await res.json();
};

// CREATE
export const createDepartment = async (data) => {
    const res = await fetch(`${BASE_URL}/api/departments`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
            name: data.name,
            code: data.code
        })
    });

    if (!res.ok) throw new Error("Failed to create department");

    return await res.json();
};

// UPDATE
export const updateDepartment = async (id, data) => {
    const res = await fetch(`${BASE_URL}/api/departments/${id}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify({
            name: data.name,
            code: data.code
        })
    });

    if (!res.ok) throw new Error("Failed to update department");

    return await res.json();
};

// DELETE
export const deleteDepartment = async (id) => {
    const res = await fetch(`${BASE_URL}/api/departments/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders()
    });

    if (!res.ok) throw new Error("Delete failed");

    return await res.text();
};