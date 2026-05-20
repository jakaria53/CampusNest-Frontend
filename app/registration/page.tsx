"use client";

import { useState } from "react";
import axios from "axios";
import { z } from "zod";

// Zod validation schema
const userSchema = z
  .object({
    name: z
      .string()
      .nonempty("Name is required")
      .regex(/^[A-Za-z ]+$/, "Name must contain only letters"),
    email: z.string().nonempty("Email is required").email("Invalid email format"),
    age: z
      .union([z.number().int().min(1, "Age must be at least 1"), z.null()])
      .nullable()
      .optional(),
    address: z.string().nonempty("Address is required"),
    gender: z.string().nonempty("Gender is required"),
    phone: z.string().nonempty("Phone is required"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    confirmPassword: z.string().min(6, "Confirm Password must be at least 6 characters long"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError("");
  setSuccess("");

  const userData = {
    name,
    email,
    age: age ? Number(age) : null,      // convert string to number or null
    address: address || null,           // empty string → null
    gender,
    phone,
    password,
    confirmPassword,
  };

  const result = userSchema.safeParse(userData);
  if (!result.success) {
    setError(result.error.issues[0].message);
    return;
  }

  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_ENDPOINT}/students/create`,
      result.data,
      { headers: { "Content-Type": "application/json" } }
    );

    setSuccess("Registration successful!");
    setName(""); setEmail(""); setAge(""); setAddress("");
    setGender(""); setPhone(""); setPassword(""); setConfirmPassword("");
  } catch (err: any) {
    // backend error message show korbe, na thakle generic
    setError(err.response?.data?.message || "Something went wrong.");
  }

  };

  return (
    <div className="p-7 flex min-h-screen items-center justify-center bg-gradient-to-r from-gray-100 to-gray-200">
      <div className="w-full max-w-2xl px-18 rounded-xl border border-blue-200 bg-white p-8 text-gray-800 shadow-2xl">
        <h2 className="mb-8 text-center text-4xl font-extrabold text-gray-900">
           Student Registration
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div className="relative">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              className="peer w-full rounded-md border-2 border-gray-300 bg-gray-50 px-4 py-3 placeholder-black"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="peer w-full rounded-md border-2 border-gray-300 bg-gray-50 px-4 py-3 placeholder-black"
            />
          </div>

          {/* Age */}
          <div className="relative">
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Age"
              className="peer w-full rounded-md border-2 border-gray-300 bg-gray-50 px-4 py-3 placeholder-black"
            />
          </div>

          {/* Address */}
          <div className="relative">
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Address"
              className="peer w-full rounded-md border-2 border-gray-300 bg-gray-50 px-4 py-3 placeholder-black"
            />
          </div>

          {/* Gender */}
          <div className="relative">
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="peer w-full rounded-md border-2 border-gray-300 bg-gray-50 px-4 py-3 placeholder-black"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          {/* Phone */}
          <div className="relative">
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone"
              className="peer w-full rounded-md border-2 border-gray-300 bg-gray-50 px-4 py-3 placeholder-black"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="peer w-full rounded-md border-2 border-gray-300 bg-gray-50 px-4 py-3 placeholder-black"
            />
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm Password"
              className="peer w-full rounded-md border-2 border-gray-300 bg-gray-50 px-4 py-3 placeholder-black"
            />
          </div>

          {error && <div className="rounded-lg bg-red-100 p-3 text-sm text-red-700">{error}</div>}
          {success && <div className="rounded-lg bg-green-100 p-3 text-sm text-green-700">{success}</div>}

          <button
            type="submit"
            className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 py-3 font-semibold text-white"
          >
            Register Now 
          </button>
        </form>
      </div>
    </div>
  );
}
