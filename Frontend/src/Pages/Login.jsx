import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
  });

  const onSubmit = async (data) => {
    setServerError("");

    try {
      // CREATE ACCOUNT
      if (isSignUp) {
        await api.post("register/", {
          username: data.username.trim(),
          email: data.email.trim(),
          password: data.password,
        });
      }

      // SIGN IN
      const response = await api.post("customer/token/", {
        email: data.email.trim(),
        password: data.password,
      });

      // SAVE TOKENS
      localStorage.setItem("customerAccess", response.data.access);
      localStorage.setItem("customerRefresh", response.data.refresh);

      // GO TO HOME PAGE
      navigate("/", { replace: true });
    } catch (err) {
      console.error("STATUS:", err.response?.status);
      console.error(
        "BACKEND RESPONSE:",
        JSON.stringify(err.response?.data, null, 2),
      );

      setServerError(
        JSON.stringify(err.response?.data || "Server connection failed"),
      );
      console.error("Authentication error:", err);
      console.error("Server response:", err.response?.data);

      const data = err.response?.data;

      if (data) {
        const firstError = Object.values(data).flat()[0];

        setServerError(
          typeof firstError === "string"
            ? firstError
            : "Something went wrong. Please try again.",
        );
      } else {
        setServerError("Unable to connect to the server.");
      }
    }
  };

  const toggleMode = () => {
    setIsSignUp((previous) => !previous);
    setServerError("");
    reset();
    setShowPassword(false);
  };

  return (
    <div className="min-h-screen w-full flex bg-white font-sans">
      {/* LEFT SIDE - LOGIN FORM */}
      <div className="w-full lg:w-[40%] xl:w-[38%] min-h-screen flex flex-col justify-center px-6 sm:px-12 lg:px-14 xl:px-20 py-10">
        <div className="w-full max-w-[460px] mx-auto">
          {/* ZILLOW LOGO */}
          <a href="/" className="flex items-center gap-2 w-fit mb-10">
            <svg
              width="34"
              height="38"
              viewBox="0 0 31 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M3 12.5L22.5 1L29 8L9 20L3 12.5Z" fill="#006AFF" />
              <path d="M2 16L28 5V29L2 33V16Z" fill="#006AFF" />
              <path d="M9 23L22 15V25L9 28V23Z" fill="white" />
            </svg>

            <span className="text-3xl font-bold tracking-tight text-[#111827]">
              Zillow<sup className="text-[9px]">®</sup>
            </span>
          </a>

          {/* HEADING */}
          <h1 className="text-3xl font-bold text-[#111827] mb-2">
            {isSignUp ? "Create your account" : "Welcome back"}
          </h1>

          <p className="text-gray-600 mb-8">
            {isSignUp
              ? "Create an account to find your place."
              : "Sign in to continue to Zillow."}
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* USERNAME */}
            {isSignUp && (
              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2 text-gray-800">
                  Username
                </label>

                <input
                  type="text"
                  placeholder="Enter your username"
                  autoComplete="username"
                  className="w-full h-12 border border-gray-300 rounded-xl px-4 outline-none focus:border-[#006AFF] focus:ring-1 focus:ring-[#006AFF]"
                  {...register("username", {
                    required: "Username is required.",
                    minLength: {
                      value: 3,
                      message: "Username must contain at least 3 characters.",
                    },
                  })}
                />

                {errors.username && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.username.message}
                  </p>
                )}
              </div>
            )}

            {/* EMAIL */}
            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2 text-gray-800">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                className="w-full h-12 border border-gray-300 rounded-xl px-4 outline-none focus:border-[#006AFF] focus:ring-1 focus:ring-[#006AFF]"
                {...register("email", {
                  required: "Email address is required.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address.",
                  },
                })}
              />

              {errors.email && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2 text-gray-800">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  className="w-full h-12 border border-gray-300 rounded-xl px-4 pr-12 outline-none focus:border-[#006AFF] focus:ring-1 focus:ring-[#006AFF]"
                  {...register("password", {
                    required: "Password is required.",
                    minLength: {
                      value: 8,
                      message: "Password must contain at least 8 characters.",
                    },
                  })}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {errors.password && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* SERVER ERROR */}
            {serverError && (
              <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3">
                <p className="text-red-600 text-sm">{serverError}</p>
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 rounded-xl bg-[#006AFF] text-white text-lg font-bold hover:bg-[#0054CC] disabled:bg-blue-300 disabled:cursor-not-allowed transition"
            >
              {isSubmitting
                ? "Please wait..."
                : isSignUp
                  ? "Create account"
                  : "Sign in"}
            </button>
          </form>

          {/* SWITCH MODE */}
          <p className="text-center text-gray-700 mt-7">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}

            <button
              type="button"
              onClick={toggleMode}
              className="text-[#0059D6] font-bold ml-1 hover:underline"
            >
              {isSignUp ? "Sign in" : "Create account"}
            </button>
          </p>

          {/* TERMS */}
          <p className="text-xs text-gray-500 mt-8 text-center leading-5">
            By continuing, you agree to Zillow's{" "}
            <a href="#terms" className="text-[#0059D6] font-semibold">
              Terms of Use
            </a>{" "}
            and{" "}
            <a href="#privacy" className="text-[#0059D6] font-semibold">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>

      {/* RIGHT SIDE - EXISTING IMAGE */}
      <div className="hidden lg:block flex-1 min-h-screen relative">
        <img
          src="/loginImage.png"
          alt="Family enjoying their home"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/10" />
      </div>
    </div>
  );
}
