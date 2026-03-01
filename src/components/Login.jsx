import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAlert } from "../contexts/AlertContext";
import { setCredentials } from "../redux/authSlice";
import api from "../services/axiosInstance";
import { useDispatch } from "react-redux";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { showAlert } = useAlert();
    const dispatch = useDispatch();

    const handleLogin = async (e) => {
        e.preventDefault();
         navigate("/dashboard");
        // try {
        //     // ✅ Your backend expects "email" and "password"
        //     const res = await api.post("/auth/login", { email, password });
        //     const token = res.data.token || res.data.accessToken;
        //     const user = res.data.user ?? null;
        //     const role = res.data.role ?? null;

        //     console.log("Login response:", res.data);

        //     // Save credentials in Redux
        //     dispatch(setCredentials({ token, user, role }));

        //     // Show success + redirect
        //     showAlert("success", "Login successful!");
        //     navigate("/dashboard");
        // } catch (err) {
        //     const msg = err.response?.data?.message || err.response?.data || err.message;
        //     showAlert("error", `Login failed: ${msg}`);
        //     console.error("Login Error:", err);
        // }
    };

    return (
        <div className="min-h-screen flex flex-col md:flex-row">
            {/* Left Side - Image / Graphic */}
            <div
                className="hidden md:block md:w-1/2 bg-cover bg-center"
                style={{ backgroundImage: "url('/your-image.jpg')" }}
            ></div>

            {/* Right Side - Login Form */}
            <div className="w-full md:w-1/2 flex items-center justify-center px-4">
                <div className="w-full max-w-md p-10 bg-white">
                    <h1 className="text-4xl font-bold mb-1">Logo</h1>
                    <p className="text-xl text-gray-700 mb-8">Welcome Back!</p>

                    <form onSubmit={handleLogin} className="space-y-6">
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

                        {/* Remember me + Forgot password */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2">
                                <input type="checkbox" className="accent-primary w-[1rem] h-[1rem]" />
                                Remember me
                            </label>
                            <Link to="/forgot-password" className="text-blue-600 hover:underline">
                                Forgot Password?
                            </Link>
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            className="w-full bg-primary hover:bg-blue-700 text-white py-2 rounded transition"
                        >
                            Login
                        </button>

                        {/* Google Sign-in */}
                        <button
                            type="button"
                            className="w-full border border-gray-300 flex items-center justify-center gap-2 py-2 rounded hover:bg-gray-100"
                        >
                            <img
                                src="https://www.svgrepo.com/show/475656/google-color.svg"
                                alt="Google"
                                className="w-5 h-5"
                            />
                            <span>Sign in with Google</span>
                        </button>

                        {/* Signup link */}
                        <p className="text-center text-sm text-gray-600 mt-4">
                            Don't have an account?{" "}
                            <Link to="/sign-up" className="text-blue-600 hover:underline">
                                Sign Up
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}
