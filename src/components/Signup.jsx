import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/axiosInstance";
import { useAlert } from "../contexts/AlertContext";

export default function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const navigate = useNavigate();
    const { showAlert } = useAlert();

    const handleSignup = async (e) => {
        e.preventDefault();

        // Optional: check if passwords match
        if (password !== confirmPassword) {
            showAlert("error", "Passwords do not match!");
            return;
        }

        try {
            const res = await api.post("/auth/register", { username, email, password });
            if (res.ok) {
                showAlert("success", "Registered successfully! Please login");
                navigate("/"); // go to login
            } else {
                const err = await res.text();
                showAlert("error", err); // shows "Username exists" if duplicate
            }
        } catch (error) {
            const msg =
                error.response?.data?.message || // JSON error
                error.response?.data ||           // plain text error
                error.message;
            showAlert("error", `Signup failed: ${msg}`);
            console.error(error);
        }
    };

    return (
        <div className="min-h-screen flex flex-col md:flex-row">
            {/* Left Side - Image / Graphic */}
            <div
                className="hidden md:block md:w-1/2 bg-cover bg-center"
                style={{ backgroundImage: "url('/your-image.jpg')" }}
            ></div>

            {/* Right Side - Signup Form */}
            <div className="w-full md:w-1/2 flex items-center justify-center px-4">
                <div className="w-full max-w-md p-10 bg-white">
                    <h1 className="text-4xl font-bold mb-1">Logo</h1>
                    <p className="text-xl text-gray-700 mb-8">Create your account</p>

                    <form onSubmit={handleSignup} className="space-y-6">
                        {/* Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        {/* Username */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Username <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Password <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Confirm Password <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        {/* Signup Button */}
                        <button
                            type="submit"
                            className="w-full bg-primary hover:bg-blue-700 text-white py-2 rounded transition"
                        >
                            Sign Up
                        </button>

                        {/* Google Signup */}
                        <button
                            type="button"
                            className="w-full border border-gray-300 flex items-center justify-center gap-2 py-2 rounded hover:bg-gray-100"
                        >
                            <img
                                src="https://www.svgrepo.com/show/475656/google-color.svg"
                                alt="Google"
                                className="w-5 h-5"
                            />
                            <span>Sign up with Google</span>
                        </button>

                        {/* Login link */}
                        <p className="text-center text-sm text-gray-600 mt-4">
                            Already have an account?{" "}
                            <Link to="/" className="text-blue-600 hover:underline">
                                Login
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}
