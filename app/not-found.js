"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const NotFound = () => {
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    // Redirect to home after 5 seconds
    const timeout = setTimeout(() => {
      router.push("/");
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white text-center">
      <h1 className="text-9xl font-extrabold tracking-widest text-red-500 animate-pulse">
        404
      </h1>
      <h2 className="text-4xl font-bold mt-5">Oops! Page Not Found</h2>
      <p className="text-lg text-gray-300 mt-3">
        The page you are looking for doesn’t exist or has been moved.
      </p>

      <Link
        href="/"
        className="mt-6 px-6 py-3 text-lg font-semibold bg-red-600 rounded-lg shadow-lg hover:bg-red-500 transition duration-300 transform hover:scale-105"
      >
        Go Home
      </Link>

      <p className="mt-4 text-gray-400 text-sm">
        Redirecting in <span className="text-red-400 font-bold">{countdown}</span> seconds...
      </p>
    </div>
  );
};

export default NotFound;
