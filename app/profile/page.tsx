"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

interface Student {
  id: number;
  name: string;
  email: string;
  age: number;
  address: string;
}

export default function ProfilePage() {
  const [student, setStudent] = useState<Student | null>(null);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login"); // login check
      return;
    }

    axios
      .get(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/students/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setStudent(res.data))
      .catch(() => {
        localStorage.removeItem("token");
        router.push("/login");
      });
  }, [router]);

  if (!student) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
          <p className="text-sm font-medium text-gray-500">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-10 bg-gray-50/50">
      <div className="w-full max-w-2xl rounded-2xl border border-gray-100 bg-white p-8 shadow-xl transition-all duration-300 hover:shadow-2xl">
        {/* Profile Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-18 w-18 items-center justify-center rounded-full bg-blue-300 text-2xl font-bold text-blue-600">
            {student.name.charAt(0).toUpperCase()}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">My Profile</h1>
          <p className="text-sm text-gray-500">Student Dashboard Account</p>
        </div>

        {/* Profile Info Fields */}
        <div className="space-y-4">
          <div className="flex flex-col gap-1 rounded-xl bg-gray-50 p-3.5 transition-colors hover:bg-gray-300">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Full Name</span>
            <span className="text-base font-medium text-gray-800">{student.name}</span>
          </div>

          <div className="flex flex-col gap-1 rounded-xl bg-gray-50 p-3.5 transition-colors hover:bg-gray-300">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Email Address</span>
            <span className="text-base font-medium text-gray-800">{student.email}</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1 rounded-xl bg-gray-50 p-3.5 transition-colors hover:bg-gray-300">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Age</span>
              <span className="text-base font-medium text-gray-800">{student.age} Years</span>
            </div>
            
            <div className="flex flex-col gap-1 rounded-xl bg-gray-50 p-3.5 transition-colors hover:bg-gray-300">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Student ID</span>
              <span className="text-base font-medium text-gray-800">#{student.id}</span>
            </div>
          </div>

          <div className="flex flex-col gap-1 rounded-xl bg-gray-50 p-3.5 transition-colors hover:bg-gray-300">
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Address</span>
            <span className="text-base font-medium text-gray-800">{student.address}</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            localStorage.removeItem("token");
            router.push("/login");
          }}
          className="mt-8 w-full rounded-xl bg-red-400 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-red-600 hover:shadow-lg active:scale-[0.98]"
        >
          Logout Account
        </button>
      </div>
    </div>
  );
}