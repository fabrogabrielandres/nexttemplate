import { SignOutButton } from "@clerk/nextjs";
import Link from "next/link";

export default function Page() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <SignOutButton>
          <p>logout</p>
        </SignOutButton>
        <Link href="/" className="text-xl font-bold">
          Mi App
        </Link>

        <div className="flex space-x-4">
          <Link
            href="/auth/login"
            className="px-3 py-2 rounded hover:bg-blue-700 transition"
          >
            Login
          </Link>

          <Link
            href="/auth/signup"
            className="px-3 py-2 rounded hover:bg-blue-700 transition"
          >
            Sign Up
          </Link>

          <Link
            href="/dashboard"
            className="px-3 py-2 rounded hover:bg-blue-700 transition"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}
