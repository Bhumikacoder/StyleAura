
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {

    const [isAuthenticated, setIsAuthenticated] = useState(null);
    const [adminName, setAdminName] = useState("");

    useEffect(() => {

        const verifyLogin = async () => {
            try {
                const response = await fetch(
                    "https://styleaura-backend-flqa.onrender.com/api/admin/verify",
                    {
                        credentials: "include"
                    }
                );

                const data = await response.json();

                if (data.success) {
                    setAdminName(data.name);
                    setIsAuthenticated(true);
                } else {
                    setIsAuthenticated(false);
                }

            } catch (error) {
                setIsAuthenticated(false);
            }
        };

        verifyLogin();

    }, []);

    if (isAuthenticated === null) {
        return <p>Checking authentication...</p>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/admin/login" replace />;
    }

    return (
        <>
            <div className="admin-welcome-message">
                Welcome, {adminName}!
            </div>

            {children}
        </>
    );
};

export default AdminRoute;
