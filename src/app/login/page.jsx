"use client";
import { signIn } from "next-auth/react";

export default function Login() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <button
          onClick={() => signIn("google", { callbackUrl: "/" })}
          className="w-full py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600"
        >
          Login with Google
        </button>
      </div>
    </div>
  );
}

