const BASE_URL = "http://localhost:8080";

export const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
    };
};

export const getDashboardStats = async () => {
    const res = await fetch(
        `${BASE_URL}/dashboard/stats`,
        {
            headers: getAuthHeaders()
        }
    );

    return await res.json();
};
// ======================
// USERS API
// ======================

export const getUsers = async () => {
    const res = await fetch(
        `${BASE_URL}/api/users`,
        {
            headers: getAuthHeaders()
        }
    );

    return await res.json();
};

export const getUsersPaged = async (page = 0, size = 5) => {
    const res = await fetch(
        `${BASE_URL}/api/users/paged?page=${page}&size=${size}`,
        {
            headers: getAuthHeaders()
        }
    );

    return await res.json();
};

export const createUser = async (data) => {
    const res = await fetch(
        `${BASE_URL}/api/users`,
        {
            method: "POST",
            headers: getAuthHeaders(),
            body: JSON.stringify(data)
        }
    );

    return await res.json();
};

export const updateUser = async (id, data) => {
    const res = await fetch(
        `${BASE_URL}/api/users/${id}`,
        {
            method: "PUT",
            headers: getAuthHeaders(),
            body: JSON.stringify(data)
        }
    );

    return await res.json();
};

export const deleteUser = async (id) => {
    const res = await fetch(
        `${BASE_URL}/api/users/${id}`,
        {
            method: "DELETE",
            headers: getAuthHeaders()
        }
    );

    return await res.json();
};