import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { signInUser } from "../supabase/auth.service";

export default function SignIn() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function validateForm() {
    if (!formData.email || !formData.password) {
      return "All fields are required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return "Enter a valid email address";
    }

    if (formData.password.length < 6) {
      return "Password must be at least 6 characters";
    }

    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      await signInUser(formData.email, formData.password);
      navigate("/dashboard");
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="">
      <p className="m-1 text-center text-sm text-gray-500">
        Sign in to your account
      </p>

      {/* Error */}
      {error && (
        <div className="mt-4  border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="mt-1 w-full border border-gray-300 px-3 py-2.5 text-sm
              focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            className="mt-1 w-full border border-gray-300 px-3 py-2.5 text-sm
              focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
          />
          <p className="mt-1 text-xs text-gray-500">
            Minimum 8 characters, with at least one letter and number
          </p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-60 transition"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      {/* Footer */}
      <p className="mt-6 text-center text-sm text-gray-600">
        Don’t have an account?{" "}
        <Link
          to="/auth/sign-up"
          className="font-medium text-green-600 hover:text-green-700 hover:underline"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
