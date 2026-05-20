import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white flex items-center justify-center p-6">
      
      <div className="w-full max-w-5xl text-center">

        {/* HERO */}
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
          Student <span className="text-indigo-400">Portal</span>
        </h1>

        <p className="mt-4 text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
          Manage courses, profile, and academic progress in one modern dashboard.
        </p>

        {/* CTA BUTTONS */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/login"
            className="px-6 py-3 rounded-xl hover:border-2 bg-indigo-500 hover:border-yellow-200 hover:bg-indigo-400 transition font-semibold shadow-lg"
          >
            Get Started
          </Link>

          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-xl border border-gray-600 hover:border-yellow-200 hover:text-blue-300 transition"
          >
            Go to Dashboard
          </Link>
        </div>

        {/* FEATURE CARDS */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 ">

          {[
            {
              title: " Courses",
              desc: "Create, update and manage your enrolled courses",
            },
            {
              title: " Profile",
              desc: "Manage your personal academic information",
            },
            {
              title: " Secure Login",
              desc: "JWT-based authentication with protected routes",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-gray-400 mt-2 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}