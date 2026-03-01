import { Link } from "react-router-dom";

export default function ForgotPassword() {
    return (
        <div className="min-h-screen flex flex-col md:flex-row">
            {/* Left Side - Image / Graphic */}
            <div className="hidden md:block md:w-1/2 bg-cover bg-center" style={{ backgroundImage: "url('/your-image.jpg')" }}>
                {/* Optional: You can add content here or just background image */}
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full md:w-1/2 flex items-center justify-center px-4">
                <div className="w-full max-w-md p-10 bg-white">
                    <h1 className="text-4xl font-bold mb-1">Logo</h1>
                    <p className="text-xl text-gray-700 mb-4">Forgot Password?</p>

                    <p className="text-sm text-gray-600 mb-8 leading-relaxed">
                        Please enter your registered email.<br />
                        We will send you a link to change your password.
                    </p>

                    <form className="space-y-6">
                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                required
                                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        {/* Send Mail Button */}
                        <button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary-dark text-white py-2 rounded transition"
                        >
                            Send Mail
                        </button>

                        {/* Navigation links */}
                        <div className="text-center text-sm text-gray-600 space-y-2">
                            <p>
                                Remember your password?{" "}
                                <Link to="/" className="text-blue-600 hover:underline">
                                    Go Back to Login
                                </Link>
                            </p>
                            <p>
                                Don't have an account?{" "}
                                <Link to="/sign-up" className="text-blue-600 hover:underline">
                                    Sign Up
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
