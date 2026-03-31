"use client";
import Link from "next/link";
import React, { useState } from "react";

const Shorten = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [generated, setGenerated] = useState("");
  const [copySuccess, setCopySuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const validate = () => {
    if (!url.trim() || !shortUrl.trim()) {
      return "Both fields are required";
    }

    try {
      const parsed = new URL(url);
      if (!["http:", "https:"].includes(parsed.protocol)) {
        return "URL must start with http:// or https://";
      }
    } catch {
      return "Invalid URL format";
    }

    if (!/^[a-z0-9-_]{3,20}$/.test(shortUrl)) {
      return "Short URL must be 3–20 chars (a-z, 0-9, -, _)";
    }

    return null;
  };

  const generate = async () => {
    const error = validate();
    if (error) {
      setMessage({ type: "error", text: error });
      return;
    }

    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, shorturl: shortUrl }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        const shortLink = `${window.location.origin}/${shortUrl}`;
        setGenerated(shortLink);
        setUrl("");
        setShortUrl("");
        setMessage({ type: "success", text: "Short link created!" });
      } else {
        setMessage({ type: "error", text: result.message });
      }
    } catch (error) {
      console.error(error);
      setMessage({
        type: "error",
        text: "Something went wrong. Try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generated);
      setCopySuccess("Copied!");
      setTimeout(() => setCopySuccess(""), 2000);
    } catch {
      setCopySuccess("Failed to copy");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
      <div className="bg-white/90 max-w-lg w-full mx-4 p-8 rounded-3xl shadow-2xl text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Shorten Your URL
        </h1>

        <div className="space-y-3">
          <input
            type="text"
            value={url}
            disabled={loading}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-purple-500 outline-none"
            placeholder="Enter your long URL"
          />

          <input
            type="text"
            value={shortUrl}
            disabled={loading}
            onChange={(e) => setShortUrl(e.target.value.toLowerCase())}
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-purple-500 outline-none"
            placeholder="Custom short URL (e.g. my-link)"
          />

          <button
            onClick={generate}
            disabled={loading}
            className={`w-full font-bold py-2 rounded-md transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-purple-600 text-white hover:bg-purple-500"
            }`}
          >
            {loading ? "Generating..." : "Generate Short Link"}
          </button>
        </div>

        {/* 🔔 Message UI */}
        {message.text && (
          <div
            className={`mt-4 p-2 rounded-md text-sm font-medium ${
              message.type === "error"
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {message.text}
          </div>
        )}

        {/* 🔗 Generated Link */}
        {generated && (
          <div className="mt-6 p-4 bg-gray-100 rounded-md shadow-md flex flex-col items-center">
            <span className="text-gray-800 font-semibold">Your Short URL:</span>

            <Link
              href={generated}
              target="_blank"
              className="text-blue-600 break-words mt-1"
            >
              {generated}
            </Link>

            <button
              onClick={copyToClipboard}
              className="mt-3 bg-black text-white px-3 py-1 rounded-md hover:bg-gray-800 transition text-sm"
            >
              Copy
            </button>

            {copySuccess && (
              <p className="mt-2 text-green-600 text-sm">{copySuccess}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Shorten;
