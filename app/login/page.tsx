"use client";

import { useState } from "react";
import axios from "axios";
import { z } from "zod";
import { useRouter } from "next/navigation";

// Zod schema for login
const loginSchema = z.object({
  email: z.string().nonempty("Email is required").email("Invalid email format"),
  password: z.string().nonempty("Password is required").min(6, "Password must be at least 6 characters"),
});

export default function LoginPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [success, setSuccess] = useState<string | null>(null);

  // Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate with Zod
    const result = loginSchema.safeParse(formData);

    if (!result.success) {
      const errorMessages = result.error.issues.map((issue) => issue.message);
      setErrors(errorMessages);
      setSuccess(null);
      return;
    }

    try {
      const res = await axios.post("http://localhost:3001/students/login", formData);

      // Save token in localStorage
      localStorage.setItem("token", res.data.token);

      setSuccess("Login successful! Redirecting...");
      setErrors([]);

      // Clear form
      setFormData({ email: "", password: "" });

      // Redirect to profile page
      setTimeout(() => {
        router.push("/profile");
      }, 1500);
    } catch (err: any) {
      setErrors([err.response?.data?.message || "Login failed"]);
      setSuccess(null);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-2000">
      <div className="bg-white w-full max-w-md p-10 rounded-3xl shadow-xl border border-gray-300">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Login</h2>

        {/* Error messages */}
        {errors.length > 0 && (
          <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4 space-y-1">
            {errors.map((err, idx) => (
              <p key={idx} className="text-sm">{err}</p>
            ))}
          </div>
        )}

        {/* Success message */}
        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded-md mb-4 text-center text-sm">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full mt-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none transition text-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full mt-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-300 focus:outline-none transition text-black"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <a href="/registration" className="text-blue-600 hover:underline">Register here 
          </a>
        </p>
      </div>
    </div>
  );
}
