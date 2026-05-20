"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import axios from "axios";

interface CoursePageProps {
  params: Promise<{ id: string }>;
}

interface CourseData {
  id: number;
  title: string;
  student?: {
    name: string;
    id?: number;
  };
}

export default function CourseDetails({ params }: CoursePageProps) {
  const unwrappedParams = use(params);
  const id = unwrappedParams.id;

  const [course, setCourse] = useState<CourseData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8000/courses`)
      .then((res) => {
        // ব্যাকএন্ডের সব ডেটা থেকে কাঙ্ক্ষিত আইডি ফিল্টার করা হচ্ছে
        const foundCourse = res.data.find((c: any) => c.id === parseInt(id));
        if (foundCourse) {
          setCourse(foundCourse);
        } else {
          setError("Course not found in the database.");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch data from the server.");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px]">
        <p className="text-slate-500 font-medium animate-pulse">Loading course info...</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-md mx-auto mt-10">
      {/* ব্যাক বাটন */}
      <Link
        href="/course"
        className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-slate-800 mb-4 transition-colors"
      >
        ← Back to Course List
      </Link>

      {error || !course ? (
        <div className="p-4 bg-amber-50 border border-amber-200 text-amber-700 rounded-xl text-sm">
          <strong>Notice:</strong> {error || "Something went wrong."}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-100/50 p-6 space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <span className="text-xs font-mono font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">
              ID: {course.id}
            </span>
            <h1 className="text-xl font-bold text-slate-800 mt-2">Course Information</h1>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-medium text-slate-400 block">Course Name</span>
            <span className="text-lg font-semibold text-emerald-600 block bg-emerald-50/40 border border-emerald-100/50 p-3 rounded-xl">
              {course.title}
            </span>
          </div>

          {course.student ? (
            <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl space-y-1">
              <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase block">
                Assigned Student
              </span>
              <span className="text-sm font-semibold text-slate-700 block">
                {course.student.name}
              </span>
            </div>
          ) : (
            <div className="bg-amber-50/50 border border-amber-100/50 p-3 rounded-xl">
              <p className="text-xs text-amber-600">No student is currently assigned to this course.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}