
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await fetch("https://styleaura-backend-flqa.onrender.com/api/admin/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (data.success) {
                navigate("/admin");
            } else {
                setError(data.message);
            }

        } catch (error) {
            setError("Server connection failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-page">
            <div className="admin-login-card">

            <div className="admin-login-logo">
                Style<span>Aura</span>
            </div>

            <p className="admin-login-label">ADMIN PANEL</p>

            <h3>Welcome Back</h3>

            <p className="admin-login-subtitle">
                Please login to manage your store.
            </p>

            <form onSubmit={handleLogin}>
                <label>Admin Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                {error && (
                    <p className="admin-login-error">{error}</p>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "LOGIN TO DASHBOARD"}
                </button>
            </form>

        </div>
    </div>
    );
};

export default AdminLogin;
