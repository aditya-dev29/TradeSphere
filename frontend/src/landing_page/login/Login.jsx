
import React, { useState } from "react";
import "./Login.css";

const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:3002"
).replace(/\/$/, "");

const DASHBOARD_URL =
    import.meta.env.VITE_DASHBOARD_URL || "http://localhost:5173";

const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
            const response = await fetch(
                `${API_URL}/api/auth/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            if (data.success) {
                window.location.href = DASHBOARD_URL;
            } else {
                setMessage(data.message || "Login failed");
            }

        } catch (error) {
            console.error("Login error:", error);
            setMessage(error.message || "Unable to connect to server");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">

                <div className="login-info">
                    <h1>Welcome Back!</h1>

                    <p>
                        Login to TradeSphere and manage your investments
                        with a simple and easy-to-use trading dashboard.
                    </p>

                    <div className="login-features">
                        <p>✓ Track your holdings</p>
                        <p>✓ Manage your orders</p>
                        <p>✓ Monitor your positions</p>
                    </div>
                </div>

                <div className="login-form-container">
                    <h2>Login to your account</h2>

                    <p className="login-subtitle">
                        Enter your registered email and password.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <label htmlFor="email">Email address</label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <label htmlFor="password">Password</label>

                        <div className="password-field">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />

                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>

                        {message && (
                            <p className="login-message" role="alert">
                                {message}
                            </p>
                        )}

                        <button type="submit" disabled={loading}>
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    <p className="signup-link">
                        Don't have an account?{" "}
                        <a href="/signup">Sign up</a>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Login;
