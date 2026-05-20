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
  const [editing, setEditing] = useState(false); // toggle for profile edit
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

  if (error) return <div className="text-red-500 mt-10 text-center">{error}</div>;
  if (!student) return <div className="mt-10 text-center">Loading...</div>;

  // Update student info
  const handleSaveStudent = () => {
  const token = localStorage.getItem("token");
  axios
    .patch(
      `http://localhost:3001/students/${student.id}`,
      {
        name: editData.name,
         age: editData.age === "" ? null : Number(editData.age), // <-- important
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


  // Delete student account
  const handleDeleteStudent = () => {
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

  // Add course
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
      })
      .catch((err) =>
        setError(err.response?.data?.message || "Error adding course")
      );
  };

  // Save course update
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
      })
      .catch((err) =>
        setError(err.response?.data?.message || "Error updating course")
      );
  };

  // Delete course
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
    <div className="p-6 py-10 min-h-screen bg-gradient-to-r from-gray-100 to-gray-200">
      <h1 className="text-3xl font-bold mb-6 mx-17  text-black text-center">My Dashboard</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}

      <div className="border p-6 py-9 rounded shadow-md bg-white text-black">
        {!editing ? (
          <>
            <p className="text-lg gap-2  w-max px-2 py-1 rounded text-center">
              <strong>Name:</strong> {student.name}
            </p>
            <p className="text-lg gap-2 flex items-center  w-max px-2 py-1 rounded">
              <strong>Age:</strong> {student.age || "N/A"}
            </p>
            <p className="text-lg gap-2 flex items-center  w-max px-2 py-1 rounded">
              <strong>Address:</strong> {student.address || "N/A"}
            </p>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => setEditing(true)}
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
              >
                Edit Info
              </button>
              <button
                onClick={handleDeleteStudent}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete Account
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-2">
            <input
              type="text"
              value={editData.name}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, name: e.target.value }))
              }
              className="border px-2 py-1 rounded w-full"
              placeholder="Name"
            />
            <input 
              type="number"
              value={editData.age}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, age: e.target.value }))
              }
              className="border px-2 py-1 rounded w-full"
              placeholder="Age"
            />
            <input
              type="text"
              value={editData.address}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, address: e.target.value }))
              }
              className="border px-2 py-1 rounded w-full"
              placeholder="Address"
            />
            <div className="flex gap-2">
              <button
                onClick={handleSaveStudent}
                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
              >
                Save
              </button>
              <button
                onClick={() => setEditing(false)}
                className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Courses */}
        <div className="mt-4">
          <h4 className="font-semibold mb-2">Courses</h4>
          <ul className="space-y-1">
            {student.courses?.map((course) => (
              <li key={course.id} className="flex gap-2 items-center">
                {editingCourseId === course.id ? (
                  <>
                    <input
                      type="text"
                      value={newCourseTitle}
                      onChange={(e) => setNewCourseTitle(e.target.value)}
                      className="border px-2 py-1 rounded"
                    />
                    <button
                      onClick={() => handleSaveCourse(course.id)}
                      className="bg-green-500 text-white px-2 rounded hover:bg-green-600"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingCourseId(null)}
                      className="bg-gray-400 text-white px-2 rounded hover:bg-gray-500"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    {course.title}
                    <button
                      onClick={() => {
                        setEditingCourseId(course.id);
                        setNewCourseTitle(course.title);
                      }}
                      className="bg-yellow-500 text-white px-2 rounded hover:bg-yellow-600"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDeleteCourse(course.id)}
                      className="bg-red-400 text-white px-2 rounded hover:bg-red-500"
                    >
                      Delete
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
          <div className="flex mt-3 gap-2">
            <input
              type="text"
              placeholder="New Course Title"
              value={courseTitle}
              onChange={(e) => setCourseTitle(e.target.value)}
              className="border px-2 py-1 rounded flex-1"
            />
            <button
              onClick={handleAddCourse}
              className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
            >
              Add Course
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
