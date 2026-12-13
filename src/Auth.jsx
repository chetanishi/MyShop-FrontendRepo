

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import "./Auth.css";


const API_URL = "http://localhost:3200";
const OTP_DURATION = 120;

function Auth() {
    const [isLogin, setIsLogin] = useState(true);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const { login } = useAuth();
    const navigate = useNavigate();

    const [message, setMessage] = useState("");

    // Login button loading
    const [loading, setLoading] = useState(false);

    // OTP popup states
    const [showOTP, setShowOTP] = useState(false);
    const [otp, setOtp] = useState("");
    const [seconds, setSeconds] = useState(OTP_DURATION);
    const [otpLoading, setOtpLoading] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);
    const [otpMessage, setOtpMessage] = useState("");

    // Password validation - signup only
    const passwordChecks = {
        length: formData.password.length >= 8,
        uppercase: /[A-Z]/.test(formData.password),
        lowercase: /[a-z]/.test(formData.password),
        number: /[0-9]/.test(formData.password),
        special: /[@$!%*?&#]/.test(formData.password),
    };

    const passwordValid = Object.values(passwordChecks).every(Boolean);

    // OTP countdown
    useEffect(() => {
        if (!showOTP || seconds <= 0) return;

        const timer = setInterval(() => {
            setSeconds((previous) => Math.max(previous - 1, 0));
        }, 1000);

        return () => clearInterval(timer);
    }, [showOTP, seconds]);

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        setMessage("");
    }

    // LOGIN AND SIGNUP
    async function handleSubmit(e) {
        e.preventDefault();
        setMessage("");

        if (!isLogin && !passwordValid) {
            setMessage("Please enter a strong password.");
            return;
        }

        try {
            setLoading(true);

            const endpoint = isLogin
                ? `${API_URL}/login`
                : `${API_URL}/signup`;

            const data = isLogin
                ? {
                    email: formData.email,
                    password: formData.password,
                }
                : {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                };

            const response = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Something went wrong."
                );
            }

            if (isLogin) {
                if (result.otpRequired) {
                    // Open OTP popup after OTP is sent
                    setOtp("");
                    setOtpMessage("");
                    setSeconds(OTP_DURATION);
                    setShowOTP(true);
                } else {
                    setMessage("OTP was not requested. Please try again.");
                }
            } else {
                setMessage(
                    result.message || "Signup successful! Please login."
                );

                setIsLogin(true);

                setFormData({
                    name: "",
                    email: formData.email,
                    password: "",
                });
            }

        } catch (error) {
            setMessage(
                error.message || "Unable to connect to the server."
            );
        } finally {
            // Always stop the login button loading state
            setLoading(false);
        }
    }

    // VERIFY OTP
    async function handleVerifyOTP(e) {
        e.preventDefault();
        setOtpMessage("");

        if (seconds <= 0) {
            setOtpMessage("OTP has expired. Please resend OTP.");
            return;
        }

        if (otp.length !== 6) {
            setOtpMessage("Please enter a valid 6-digit OTP.");
            return;
        }

        try {
            setOtpLoading(true);

            const response = await fetch(`${API_URL}/verify-otp`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: formData.email,
                    otp: otp,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "OTP verification failed."
                );
            }

            if (!result.token) {
                throw new Error("Authentication token not received.");
            }

            // Authenticate only after OTP verification
            login(result.token);

            setShowOTP(false);
            navigate("/");

        } catch (error) {
            setOtpMessage(error.message);
        } finally {
            setOtpLoading(false);
        }
    }

    // RESEND OTP
    async function handleResendOTP() {
        setOtpMessage("");

        if (seconds > 0) {
            return;
        }

        try {
            setResendLoading(true);

            const response = await fetch(`${API_URL}/resend-otp`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: formData.email,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to resend OTP."
                );
            }

            // Start a fresh two-minute countdown
            setOtp("");
            setSeconds(OTP_DURATION);
            setOtpMessage("A new OTP has been sent to your email.");

        } catch (error) {
            setOtpMessage(error.message);
        } finally {
            setResendLoading(false);
        }
    }

    // CLOSE OTP POPUP
    function closeOTP() {
        setShowOTP(false);
        setOtp("");
        setOtpMessage("");
    }

    function toggleForm() {
        setIsLogin(!isLogin);
        setMessage("");

        setFormData({
            name: "",
            email: "",
            password: "",
        });
    }

    return (
        <>
            <div className="auth-container">
                <div className="auth-card">

                    <h2>
                        {isLogin ? "Welcome Back!" : "Create Account"}
                    </h2>

                    <p className="auth-subtitle">
                        {isLogin
                            ? "Login to your MyShop account"
                            : "Sign up to get started with MyShop"}
                    </p>

                    <form onSubmit={handleSubmit}>

                        {!isLogin && (
                            <div className="auth-input-group">
                                <label htmlFor="name">Full Name</label>

                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        )}

                        <div className="auth-input-group">
                            <label htmlFor="email">Email Address</label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="auth-input-group">
                            <label htmlFor="password">Password</label>

                            <input
                                id="password"
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* Password requirements - signup only */}
                        {!isLogin && (
                            <div className="password-requirements">
                                <p>Password must contain:</p>

                                <ul>
                                    <li className={passwordChecks.length ? "valid" : ""}>
                                        {passwordChecks.length ? "✓" : "○"} At least 8 characters
                                    </li>

                                    <li className={passwordChecks.uppercase ? "valid" : ""}>
                                        {passwordChecks.uppercase ? "✓" : "○"} One uppercase letter (A-Z)
                                    </li>

                                    <li className={passwordChecks.lowercase ? "valid" : ""}>
                                        {passwordChecks.lowercase ? "✓" : "○"} One lowercase letter (a-z)
                                    </li>

                                    <li className={passwordChecks.number ? "valid" : ""}>
                                        {passwordChecks.number ? "✓" : "○"} One number (0-9)
                                    </li>

                                    <li className={passwordChecks.special ? "valid" : ""}>
                                        {passwordChecks.special ? "✓" : "○"} One special character (@, #, $...)
                                    </li>
                                </ul>
                            </div>
                        )}

                        {message && (
                            <p className="auth-message" role="status">
                                {message}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="auth-button"
                            disabled={loading}
                        >
                            {loading
                                ? "Please wait..."
                                : isLogin
                                    ? "Login"
                                    : "Sign Up"}
                        </button>

                    </form>

                    <p className="auth-toggle">
                        {isLogin
                            ? "Don't have an account?"
                            : "Already have an account?"}

                        <button
                            type="button"
                            onClick={toggleForm}
                            className="auth-toggle-button"
                        >
                            {isLogin ? "Sign Up" : "Login"}
                        </button>
                    </p>

                </div>
            </div>

            {/* OTP POPUP */}
            {showOTP && (
                <div className="otp-overlay">
                    <div className="otp-modal">

                        <button
                            type="button"
                            className="otp-close"
                            onClick={closeOTP}
                            aria-label="Close OTP popup"
                        >
                            ×
                        </button>

                        <h2>Verify Your Email</h2>

                        <p className="otp-description">
                            We have sent a 6-digit OTP to:
                        </p>

                        <p className="otp-email">
                            {formData.email}
                        </p>

                        <form onSubmit={handleVerifyOTP}>

                            <div className="auth-input-group">
                                <label htmlFor="otp">Enter OTP</label>

                                <input
                                    id="otp"
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="one-time-code"
                                    maxLength="6"
                                    placeholder="Enter 6-digit OTP"
                                    value={otp}
                                    onChange={(e) => {
                                        const value = e.target.value;

                                        if (/^\d{0,6}$/.test(value)) {
                                            setOtp(value);
                                        }
                                    }}
                                    required
                                />
                            </div>

                            <div className="otp-timer">
                                <span>OTP expires in</span>

                                <strong>
                                    {String(minutes).padStart(2, "0")}:
                                    {String(remainingSeconds).padStart(2, "0")}
                                </strong>
                            </div>

                            {seconds === 0 && (
                                <p className="otp-expired">
                                    Your OTP has expired. Please resend it.
                                </p>
                            )}

                            {otpMessage && (
                                <p className="auth-message" role="status">
                                    {otpMessage}
                                </p>
                            )}

                            <div className="otp-buttons">

                                <button
                                    type="button"
                                    className="otp-resend-button"
                                    onClick={handleResendOTP}
                                    disabled={seconds > 0 || resendLoading}
                                >
                                    {resendLoading
                                        ? "Sending..."
                                        : "Resend OTP"}
                                </button>

                                <button
                                    type="submit"
                                    className="otp-next-button"
                                    disabled={otpLoading || seconds === 0}
                                >
                                    {otpLoading ? "Verifying..." : "Next"}
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            )}
        </>
    );
}

export default Auth;
