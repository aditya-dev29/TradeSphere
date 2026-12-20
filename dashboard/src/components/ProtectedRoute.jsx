
import React, { useState, useEffect } from "react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3002"
).replace(/\/$/, "");

const FRONTEND_URL =
  import.meta.env.VITE_FRONTEND_URL ||
  "http://localhost:5174";

const ProtectedRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/auth/me`,
          { credentials: "include" }
        );

        setIsAuthenticated(response.ok);
      } catch (error) {
        console.error("Authentication error:", error);
        setIsAuthenticated(false);
      }
    };

    verifyUser();
  }, []);

  if (isAuthenticated === null) {
    return <p>Checking authentication...</p>;
  }

  if (!isAuthenticated) {
    window.location.replace(`${FRONTEND_URL}/login`);
    return null;
  }

  return children;
};

export default ProtectedRoute;
