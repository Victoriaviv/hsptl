import React from "react";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";
import heroImage from "../assets/hospital1.jpg";

export default function LandingPage({ setUser }) {
  const [isLogin, setIsLogin] = React.useState(true);

  const handleSubmit = async (formData) => {
    // For demo: set user directly
    setUser({
      id: Math.random().toString(),
      ...formData,
      name: formData.name || formData.email.split("@")[0],
    });
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Hero Image */}
      <div className="hidden md:flex w-1/2 relative">
        <img
          src={heroImage}
          alt="Hospital Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center p-8">
          <h1 className="text-5xl font-bold text-white mb-4 text-center">
            Welcome to Our Hospital
          </h1>
          <p className="text-xl text-white text-center max-w-sm">
            Manage healthcare efficiently for patients, doctors, and admins.
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-2xl animate-fadeIn">
          <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">
            {isLogin ? "Sign In" : "Create Account"}
          </h2>
          <p className="text-gray-500 mb-6 text-center">
            {isLogin
              ? "Welcome back! Please login to continue."
              : "Join our platform to manage your healthcare efficiently."}
          </p>

          {/* Form */}
          {isLogin ? (
            <LoginForm onSubmit={handleSubmit} />
          ) : (
            <RegisterForm onSubmit={handleSubmit} />
          )}

          {/* Toggle link */}
          <div className="mt-6 text-center text-gray-600 text-sm">
            {isLogin ? (
              <>
                Don't have an account?{" "}
                <button
                  onClick={() => setIsLogin(false)}
                  className="text-blue-600 font-medium hover:underline"
                >
                  Sign Up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setIsLogin(true)}
                  className="text-blue-600 font-medium hover:underline"
                >
                  Sign In
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
