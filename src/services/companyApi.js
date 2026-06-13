const BASE_URL = "http://localhost:8080";

const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    return {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
    };
};

export const getCompanies = async () => {
    const res = await fetch(
        `${BASE_URL}/companies`,
        {
            headers: getAuthHeaders()
        }
    );

    return await res.json();
};

export const createCompany = async (data) => {
    const res = await fetch(
        `${BASE_URL}/companies`,
        {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify(data)
        }
    );

    return await res.json();
};

export const updateCompany = async (id, data) => {
    const res = await fetch(
        `${BASE_URL}/companies/${id}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify(data)
        }
    );

    return await res.json();
};

export const deleteCompany = async (id) => {
    const res = await fetch(
        `${BASE_URL}/companies/${id}`,
        {
            method: "DELETE",
            headers: getAuthHeaders()
        }
    );

    return await res.text();
};