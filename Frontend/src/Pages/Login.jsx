
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [step, setStep] = useState(1);
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleContinue = async (e) => {
    e.preventDefault();
    setError("");

    if (!validEmail) {
      setError("Please enter a valid email address.");
      return;
    }

    if (step === 1) {
      if (isSignUp && !username.trim()) {
        setError("Please enter a username.");
        return;
      }

      setStep(2);
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      if (isSignUp) {
        await api.post("register/", {
          username: username.trim(),
          email: email.trim(),
          password,
        });
      }

      const response = await api.post("customer/token/", {
        email: email.trim(),
        password,
      });

      localStorage.setItem("customerAccess", response.data.access);
      localStorage.setItem("customerRefresh", response.data.refresh);

      navigate("/");
    } catch (err) {
      console.error("Authentication error:", err);

      const data = err.response?.data;

      if (data) {
        const firstError = Object.values(data).flat()[0];
        setError(
          typeof firstError === "string"
            ? firstError
            : "Something went wrong. Please try again."
        );
      } else {
        setError("Cannot connect to the server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEmail("");
    setUsername("");
    setPassword("");
    setStep(1);
    setError("");
    setShowPassword(false);
    setIsSignUp((prev) => !prev);
  };

  return (
    <div className="min-h-screen w-full flex bg-white font-sans">

      {/* LEFT SIDE */}
      <div className="w-full lg:w-[38%] xl:w-[37.5%] min-h-screen flex flex-col px-6 sm:px-12 lg:px-14 xl:px-20 py-8">

        {/* LOGO */}
        <a href="/" className="flex items-center gap-1 w-fit mb-1">
          <svg
            width="31"
            height="34"
            viewBox="0 0 31 34"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 12.5L22.5 1L29 8L9 20L3 12.5Z"
              fill="#006AFF"
            />
            <path
              d="M2 16L28 5V29L2 33V16Z"
              fill="#006AFF"
            />
            <path
              d="M9 23L22 15V25L9 28V23Z"
              fill="white"
            />
          </svg>

          <span className="text-[34px] font-bold tracking-tight text-[#111827]">
            Zillow<sup className="text-[9px] ml-0.5">®</sup>
          </span>
        </a>

        {/* FORM */}
        <div className="w-full max-w-[460px]">

          <h1 className="text-[27px] font-bold text-[#111827] mb-5">
            {isSignUp ? "Create account" : "Sign in"}
          </h1>

          <form onSubmit={handleContinue}>

            {/* EMAIL */}
            <div className="mb-4">
              <label className="block text-[18px] font-semibold text-[#111827] mb-2">
                Email Address <span className="text-red-600">*</span>
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full h-12 border border-[#858B9B] rounded-[17px] px-5 text-lg outline-none focus:border-[#006AFF] focus:ring-1 focus:ring-[#006AFF]"
              />
            </div>

            {/* USERNAME */}
            {isSignUp && step === 1 && (
              <div className="mb-5">
                <label className="block text-[18px] font-semibold text-[#111827] mb-2">
                  Username <span className="text-red-600">*</span>
                </label>

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  minLength={3}
                  className="w-full h-12 border border-[#858B9B] rounded-[17px] px-5 text-lg outline-none focus:border-[#006AFF] focus:ring-1 focus:ring-[#006AFF]"
                />
              </div>
            )}

            {/* PASSWORD */}
            {step === 2 && (
              <div className="mb-5">
                <label className="block text-[18px] font-semibold text-[#111827] mb-2">
                  Password <span className="text-red-600">*</span>
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={8}
                    className="w-full h-12 border border-[#858B9B] rounded-[17px] px-5 pr-16 text-lg outline-none focus:border-[#006AFF] focus:ring-1 focus:ring-[#006AFF]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-[#006AFF]"
                  >
                    {showPassword ? (
                      <EyeOff size={20} color="black" />
                    ) : (
                      <Eye size={20} color="black" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* ERROR */}
            {error && (
              <p className="text-red-600 text-sm mb-4">
                {error}
              </p>
            )}

            {/* CONTINUE */}
            <button
              type="submit"
              disabled={
                loading ||
                !validEmail ||
                (isSignUp && step === 1 && !username.trim()) ||
                (step === 2 && password.length < 8)
              }
              className="w-full h-12 rounded-[17px] bg-[#006AFF] text-white text-[22px] font-bold hover:bg-[#0054CC] disabled:bg-[#9BB5F0] disabled:cursor-not-allowed"
            >
              {loading
                ? "Please wait..."
                : step === 1
                  ? "Continue"
                  : isSignUp
                    ? "Create account"
                    : "Sign in"}
            </button>

          </form>

          {/* SWITCH ACCOUNT MODE */}
          <p className="text-[19px] mt-6 text-[#111827]">
            {isSignUp ? "Already have an account?" : "New to Zillow?"}

            <button
              type="button"
              onClick={resetForm}
              className="text-[#0059D6] font-bold ml-1 hover:underline"
            >
              {isSignUp ? "Sign in" : "Create account"}
            </button>
          </p>

          {/* DIVIDER */}
          <div className="flex items-center gap-4 my-7">
            <div className="flex-1 h-[1.5px] bg-[#454B59]" />
            <span className="text-[#454B59] text-lg">OR</span>
            <div className="flex-1 h-[1.5px] bg-[#454B59]" />
          </div>

          {/* GOOGLE */}
          <button
            type="button"
            onClick={() => setError("Google login is not configured yet.")}
            className="w-full h-12 border border-[#858B9B] rounded-[17px] flex items-center px-5 gap-3 md:text-[21px] text-[#111827] hover:bg-gray-50 mb-3"
          >
            Continue with Google
          </button>

          {/* APPLE */}
          <button
            type="button"
            onClick={() => setError("Apple login is not configured yet.")}
            className="w-full h-12 border border-[#858B9B] rounded-[17px] flex items-center px-5 gap-3 md:text-[21px] text-[#111827] hover:bg-gray-50"
          >
            Continue with Apple
          </button>

          {/* TERMS */}
          <p className="text-[16px] text-[#111827] mt-7">
            By submitting, I accept Zillow's{" "}
            <a href="#terms" className="text-[#0059D6] font-semibold hover:underline">
              terms of use
            </a>
          </p>

        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="hidden lg:block flex-1 min-h-screen relative overflow-hidden">
        <img
          src="/loginImage.png"
          alt="Family enjoying time together in their home garden"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      </div>

    </div>
  );
}
