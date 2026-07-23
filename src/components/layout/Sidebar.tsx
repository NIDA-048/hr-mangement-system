import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white p-5">

      <h1 className="text-2xl font-bold mb-8">
        HR System
      </h1>

      <nav className="flex flex-col space-y-3">

        <Link
          href="/"
          className="rounded-md p-2 hover:bg-gray-700"
        >
          Dashboard
        </Link>

        <Link
          href="/companies"
          className="rounded-md p-2 hover:bg-gray-700"
        >
          Companies
        </Link>

        <Link
          href="/designation"
          className="rounded-md p-2 hover:bg-gray-700"
        >
          Designations
        </Link>

        <Link
          href="/employees"
          className="rounded-md p-2 hover:bg-gray-700"
        >
          Employees
        </Link>

        <Link
          href="/salaries"
          className="rounded-md p-2 hover:bg-gray-700"
        >
          Salaries
        </Link>

        <Link
          href="/projects"
          className="rounded-md p-2 hover:bg-gray-700"
        >
          Projects
        </Link>

      </nav>

    </aside>
  );
}