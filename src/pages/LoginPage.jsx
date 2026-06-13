import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setToken, getUserRole } from "../utils/auth";

function LoginPage() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

  const handleLogin = async () => {
    try {
        const response = await fetch("http://localhost:8080/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        if (!response.ok) {
            alert("Invalid username or password");
            return;
        }

        const data = await response.json();

        console.log("LOGIN RESPONSE:", data);

        // 🔐 STORE ONLY TOKEN
        setToken(data.token);

        alert("Login successful");

        // 🚀 WAIT A MOMENT (important for token sync)
        setTimeout(() => {
            const role = getUserRole();

            if (role === "ADMIN") {
                navigate("/dashboard");
            } else {
                navigate("/dashboard");
            }
        }, 100);

    } catch (error) {
        console.error("Login error:", error);
        alert("Server not reachable");
    }
};
    return (
        <div className="container mt-5">

            <h2>Smart ERP Login</h2>

            <div className="card p-4 mt-3">

                <div className="mb-3">
                    <label>Username</label>
                    <input
                        type="text"
                        className="form-control"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label>Password</label>
                    <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button
                    className="btn btn-primary"
                    onClick={handleLogin}
                >
                    Login
                </button>

            </div>

        </div>
    );
}

export default LoginPage;