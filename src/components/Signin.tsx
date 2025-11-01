"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Logo from "@/components/Logo";

export default function SignInPage() {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-50">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-full max-w-md text-center">
        <div className="flex justify-center mb-6">
          <Logo />
        </div>

        {!session ? (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Welcome Back</h1>
            <p className="text-gray-500 mb-6">
              Sign in to continue to your account
            </p>

            {/* Google Sign In */}
            <button
              onClick={() => signIn("google")}
              className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 rounded-lg py-3 text-gray-700 font-medium hover:bg-gray-50 transition mb-4"
            >
              <Image
                src="/images/google.svg"
                alt="Google"
                width={20}
                height={20}
              />
              Sign in with Google
            </button>

            {/* Facebook Sign In */}
            <button
              onClick={() => signIn("facebook")}
              className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white rounded-lg py-3 font-medium hover:bg-blue-700 transition"
            >
              <Image
                src="/images/facebook.png"
                alt="Facebook"
                width={20}
                height={20}
              />
              Sign in with Facebook
            </button>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Hello, {session.user?.name}
            </h1>
            <p className="text-gray-500 mb-6">
              You are signed in with {session.user?.email}
            </p>

            <button
              onClick={() => signOut()}
              className="w-full bg-red-600 text-white rounded-lg py-3 font-medium hover:bg-red-500 transition"
            >
              Sign out
            </button>
          </>
        )}
      </div>
    </div>
  );
}
