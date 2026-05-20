"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

interface Course {
  id: number;
  title: string;
}

interface Student {
  id: number;
  name: string;                      
  age?: number;
  address?: string;
  courses?: Course[];
}

export default function DashboardPage() {
  const [student, setStudent] = useState<Student | null>(null);
  const [courseTitle, setCourseTitle] = useState("");
  const [editing, setEditing] = useState(false); 
  const [editData, setEditData] = useState({ name: "", age: "", address: "" });
  const [editingCourseId, setEditingCourseId] = useState<number | null>(null);
  const [newCourseTitle, setNewCourseTitle] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    axios
      .get("http://localhost:3001/students/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setStudent(res.data);
        setEditData({
          name: res.data.name || "",
          age: res.data.age?.toString() || "",
          address: res.data.address || "",
        });
      })
      .catch(() => {
        setError("Failed to load your data. Please login again.");
        localStorage.removeItem("token");
        router.push("/login");
      });
  }, [router]);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50/50 px-4">
        <div className="w-full max-w-md rounded-2xl border border-red-100 bg-red-50 p-6 text-center shadow-lg shadow-red-100/50">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 font-bold text-lg">!</div>
          <p className="font-semibold text-red-700">{error}</p>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50/50">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent shadow-md"></div>
          <p className="text-sm font-semibold tracking-wide text-slate-500 animate-pulse">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const handleSaveStudent = () => {
    const token = localStorage.getItem("token");
    axios
      .patch(
        `http://localhost:3001/students/${student.id}`,
        {
          name: editData.name,
          age: editData.age === "" ? null : Number(editData.age),
          address: editData.address === "" ? null : editData.address,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        setStudent((prev) => prev ? { ...prev, ...res.data } : prev);
        setEditing(false);
      })
      .catch((err) =>
        setError(err.response?.data?.message || "Error updating profile")
      );
  };

  const handleDeleteStudent = () => {
    if (!confirm("Are you sure you want to permanently delete your account?")) return;
    const token = localStorage.getItem("token");
    axios
      .delete(`http://localhost:3001/students/${student.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        localStorage.removeItem("token");
        router.push("/login");
      })
      .catch((err) =>
        setError(err.response?.data?.message || "Error deleting account")
      );
  };

  const handleAddCourse = () => {
    if (!courseTitle) {
      setError("Enter course title");
      return;
    }
    const token = localStorage.getItem("token");
    axios
      .post(`http://localhost:3001/courses/${student.id}`,
        { title: courseTitle },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        setStudent((prev) =>
          prev ? { ...prev, courses: [...(prev.courses || []), res.data] } : prev
        );
        setCourseTitle("");
        setError("");
      })
      .catch((err) =>
        setError(err.response?.data?.message || "Error adding course")
      );
  };

  const handleSaveCourse = (courseId: number) => {
    if (!newCourseTitle) {
      setError("Course title required");
      return;
    }
    const token = localStorage.getItem("token");
    axios
      .put(
        `http://localhost:3001/courses/${courseId}`,
        { title: newCourseTitle },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => {
        setStudent((prev) =>
          prev
            ? {
                ...prev,
                courses: prev.courses?.map((c) =>
                  c.id === courseId ? res.data : c
                ),
              }
            : prev
        );
        setEditingCourseId(null);
        setNewCourseTitle("");
        setError("");
      })
      .catch((err) =>
        setError(err.response?.data?.message || "Error updating course")
      );
  };

  const handleDeleteCourse = (courseId: number) => {
    const token = localStorage.getItem("token");
    axios
      .delete(`http://localhost:3001/courses/${courseId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        setStudent((prev) =>
          prev
            ? { ...prev, courses: prev.courses?.filter((c) => c.id !== courseId) }
            : prev
        );
      })
      .catch((err) =>
        setError(err.response?.data?.message || "Error deleting course")
      );
  };

  return (
    <div className="min-h-screen bg-slate-50/70 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        
        {/* Top Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200/60 pb-6">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Student <span className="text-blue-600">Dashboard</span>
            </h1>
            <p className="mt-1.5 text-sm font-medium text-slate-500">
              Manage your dynamic profile information and academic matrix
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
            <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
            Active Session
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-600 shadow-sm flex items-center gap-2">
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Main Workspace Card */}
        <div className="space-y-8">
          
          {/* Profile Section Container */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-100/40 sm:p-8">
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">👤</div>
                <h3 className="text-lg font-bold text-slate-800">Personal Profile</h3>
              </div>
            </div>
            
            {!editing ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 transition-all hover:bg-slate-100/50">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Full Name</span>
                    <p className="mt-1.5 text-base font-bold text-slate-800">{student.name}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 transition-all hover:bg-slate-100/50">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Age Metrics</span>
                    <p className="mt-1.5 text-base font-bold text-slate-800">{student.age ? `${student.age} Years` : "N/A"}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 transition-all hover:bg-slate-100/50">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Location</span>
                    <p className="mt-1.5 text-base font-bold text-slate-800 truncate">{student.address || "N/A"}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-5">
                  <button
                    onClick={() => setEditing(true)}
                    className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-200 transition-all hover:bg-blue-700 hover:shadow-lg active:scale-95"
                  >
                    Modify Profile
                  </button>
                  <button
                    onClick={handleDeleteStudent}
                    className="text-xs font-bold text-red-500 hover:text-red-700 hover:underline transition-all"
                  >
                    Terminate Account
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-5 rounded-2xl bg-slate-50/50 p-5 border border-slate-100 shadow-inner">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Full Name</label>
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) => setEditData((prev) => ({ ...prev, name: e.target.value }))}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all shadow-sm"
                      placeholder="Name"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Age</label>
                    <input 
                      type="number"
                      value={editData.age}
                      onChange={(e) => setEditData((prev) => ({ ...prev, age: e.target.value }))}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all shadow-sm"
                      placeholder="Age"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Address</label>
                    <input
                      type="text"
                      value={editData.address}
                      onChange={(e) => setEditData((prev) => ({ ...prev, address: e.target.value }))}
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all shadow-sm"
                      placeholder="Address"
                    />
                  </div>
                </div>

                <div className="flex gap-2 justify-center pt-2 ">
                  <button
                    onClick={() => setEditing(false)}
                    className="rounded-xl bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-300 active:scale-95"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveStudent}
                    className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-emerald-100 transition-all hover:bg-emerald-700 active:scale-95 "
                  >
                    Save 
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Courses Section Container */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-100/40 sm:p-8">
            <div className="mb-5 flex items-center gap-2.5">
              <h3 className="text-lg font-bold text-slate-800">Academic Courses ({student.courses?.length || 0})</h3>
            </div>
            
            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/30">
              <ul className="divide-y divide-slate-100">
                {student.courses && student.courses.length > 0 ? (
                  student.courses.map((course) => (
                    <li key={course.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 transition-colors hover:bg-slate-50/80">
                      {editingCourseId === course.id ? (
                        <div className="flex flex-1 flex-col sm:flex-row gap-2 w-full items-center">
                          <input
                            type="text"
                            value={newCourseTitle}
                            onChange={(e) => setNewCourseTitle(e.target.value)}
                            className="w-full flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 transition-all shadow-sm"
                          />
                          <div className="flex gap-1.5 w-full sm:w-auto justify-end">
                            <button
                              onClick={() => setEditingCourseId(null)}
                              className="rounded-xl bg-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition-all hover:bg-slate-300"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleSaveCourse(course.id)}
                              className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-emerald-700 shadow-sm"
                            >
                              Commit
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[10px] font-bold text-blue-600">
                              🔖
                            </span>
                            <span className="text-sm font-semibold text-slate-700 truncate">
                              {course.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 justify-end">
                            <button
                              onClick={() => {
                                setEditingCourseId(course.id);
                                setNewCourseTitle(course.title);
                              }}
                              className="rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700 transition-all hover:bg-amber-100"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteCourse(course.id)}
                              className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 transition-all hover:bg-red-100"
                            >
                              Remove
                            </button>
                          </div>
                        </>
                      )}
                    </li>
                  ))
                ) : (
                  <div className="py-8 text-center">
                    <p className="text-sm font-medium text-slate-400">No active academic courses assigned yet.</p>
                  </div>
                )}
              </ul>
            </div>

            {/* Add Course Control */}
            <div className="mt-5 flex flex-col sm:flex-row gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-100">
              <input
                type="text"
                placeholder="New Course Title (e.g., Advanced Web Programming)"
                value={courseTitle}
                onChange={(e) => setCourseTitle(e.target.value)}
                className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 transition-all placeholder:text-slate-400 shadow-sm"
              />
              <button
                onClick={handleAddCourse}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-100 transition-all hover:bg-blue-700 active:scale-[0.98] whitespace-nowrap"
              >
                Enroll Course
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}