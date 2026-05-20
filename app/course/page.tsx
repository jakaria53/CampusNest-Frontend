"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";

interface Course {
  id: number;
  title: string;
  student?: {
    name: string;
  };
}

export default function CoursePage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get("http://localhost:8000/courses")
      .then((res) => {
        setCourses(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching courses:", err);
        setError("Failed to load courses. Please check your backend connection.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <p className="text-slate-500 font-medium animate-pulse">Loading courses...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto my-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">
        <strong>Error:</strong> {error}
      </div>
    );
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Academic Courses</h1>
        <span className="bg-slate-100 text-slate-600 text-xs font-semibold px-2.5 py-1 rounded-full">
          Total: {courses.length}
        </span>
      </div>

      {courses.length === 0 ? (
        <div className="text-center py-10 border border-dashed rounded-xl bg-slate-50">
          <p className="text-slate-400 text-sm">No courses available at the moment.</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="group flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md hover:border-slate-300 transition-all"
            >
              <div className="space-y-1">
                <h2 className="font-semibold text-slate-700 group-hover:text-emerald-600 transition-colors">
                  {course.title}
                </h2>
                <p className="text-xs text-slate-400 font-mono">ID: {course.id}</p>
              </div>

              <Link
                href={`/course/${course.id}`}
                className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600 transition-all hover:bg-emerald-600 hover:text-white active:scale-95"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}