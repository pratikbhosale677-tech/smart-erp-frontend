import { jwtDecode } from "jwt-decode";

export const setToken = (token) => {
    localStorage.setItem("token", token);
};

export const getToken = () => {
    return localStorage.getItem("token");
};

export const removeToken = () => {
    localStorage.removeItem("token");
};

const decodeToken = () => {
    const token = getToken();
    if (!token) return null;

    try {
        return jwtDecode(token);
    } catch (err) {
        console.error("Invalid token");
        return null;
    }
};

export const getUserRole = () => {
    const decoded = decodeToken();
    return decoded ? decoded.role : null;
};

export const getUsername = () => {
    const decoded = decodeToken();
    return decoded ? decoded.sub : null;
};