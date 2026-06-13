const BASE_URL = "http://localhost:8080";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

// GET ALL EMPLOYEES
export const getEmployees = async () => {
  const res = await fetch(
    `${BASE_URL}/employee/all`,
    {
      headers: getAuthHeaders(),
    }
  );

  return await res.json();
};

// CREATE EMPLOYEE
export const createEmployee = async (data) => {
  const res = await fetch(
    `${BASE_URL}/employee/save`,
    {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }
  );

  return await res.json();
};

// UPDATE EMPLOYEE
export const updateEmployee = async (id, data) => {
  const res = await fetch(
    `${BASE_URL}/employee/${id}`,
    {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }
  );

  return await res.json();
};

// DELETE EMPLOYEE
export const deleteEmployee = async (id) => {
  const res = await fetch(
    `${BASE_URL}/employee/${id}`,
    {
      method: "DELETE",
      headers: getAuthHeaders(),
    }
  );

  return await res.text();
};