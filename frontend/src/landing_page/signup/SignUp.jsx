
import React, { useState } from "react";
import "./SignUp.css";

const SignUp = () => {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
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
        setSuccess(false);
        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:3002/api/auth/signup",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Signup failed");
            }

            setSuccess(true);
            setMessage("Account created successfully! You can now log in.");

            setFormData({
                username: "",
                email: "",
                password: ""
            });

            setShowPassword(false);

        } catch (error) {
            setSuccess(false);
            setMessage(error.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signup-page">
            <div className="signup-container">

                <div className="signup-info">
                    <h1>Welcome to TradeSphere</h1>
                    <p>
                        Start your investment journey with a simple,
                        secure and easy-to-use trading dashboard.
                    </p>

                    <div className="signup-features">
                        <p>✓ Manage your holdings</p>
                        <p>✓ Track your orders</p>
                        <p>✓ Monitor your investments</p>
                    </div>
                </div>

                <div className="signup-form-container">
                    <h2>Create your account</h2>
                    <p className="signup-subtitle">
                        Enter your details to get started.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            placeholder="Enter your username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                        />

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
                                placeholder="Create a password"
                                value={formData.password}
                                onChange={handleChange}
                                minLength={8}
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
                            <p
                                className={
                                    success
                                        ? "signup-message success"
                                        : "signup-message error"
                                }
                                role="status"
                            >
                                {message}
                            </p>
                        )}

                        <button type="submit" disabled={loading}>
                            {loading ? "Creating account..." : "Create Account"}
                        </button>
                    </form>

                    <p className="login-link">
                        Already have an account? <a href="/login">Login</a>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default SignUp;
