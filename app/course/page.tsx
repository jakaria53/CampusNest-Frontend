import Link from "next/link";

export default function CoursePage() {
  const courses = [
    { id: 1, title: "React Basics" },
    { id: 2, title: "Next.js Advanced" },
    { id: 3, title: "Node.js for Beginners" },
  ];

  return (
    <div>
      <h1> Course List</h1>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <Link href={`/course/${course.id}`}>{course.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
