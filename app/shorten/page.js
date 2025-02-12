"use client";
import Link from "next/link";
import React, { useState } from "react";

const Shorten = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [generated, setGenerated] = useState("");
  const [copySuccess, setCopySuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!url.trim() || !shortUrl.trim()) {
      alert("⚠️ Please enter both a long URL and a short URL!");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, shorturl: shortUrl }),
      });

      const result = await response.json();
      setLoading(false);

      if (response.ok && result.success) {
        setGenerated(`${window.location.origin}/${shortUrl}`);
        setUrl("");
        setShortUrl("");
        alert("✅ " + result.message);
      } else {
        alert("⚠️ " + result.message);
      }
    } catch (error) {
      console.error("Error generating URL:", error);
      alert("❌ Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (generated) {
      navigator.clipboard
        .writeText(generated)
        .then(() => {
          setCopySuccess("✅ Link copied!");
          setTimeout(() => setCopySuccess(""), 3000);
        })
        .catch((error) => {
          console.error("Failed to copy link:", error);
        });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
      <div className="bg-white bg-opacity-90 max-w-lg w-full mx-4 p-8 rounded-3xl shadow-2xl text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Shorten Your URL
        </h1>

        <div className="space-y-3">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-purple-500 outline-none"
            placeholder="Enter Your Long URL"
          />

          <input
            type="text"
            value={shortUrl}
            onChange={(e) => setShortUrl(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-purple-500 outline-none"
            placeholder="Enter Your Custom Short URL"
          />

          <button
            onClick={generate}
            disabled={loading}
            className={`w-full font-bold py-2 rounded-md transition duration-300 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-purple-600 text-white hover:bg-purple-500"
            }`}
          >
            {loading ? "Generating..." : "Generate Short Link"}
          </button>
        </div>

        {generated && (
          <div className="mt-6 p-4 bg-gray-100 rounded-md shadow-md flex flex-col items-center">
            <span className="text-gray-800 font-semibold">Your Short URL:</span>
            <code className="text-blue-600 break-words mt-1">
              <Link href={generated} target="_blank">
                {generated}
              </Link>
            </code>
            <button
              onClick={copyToClipboard}
              className="mt-3 bg-black text-white px-3 py-1 rounded-md hover:bg-gray-800 transition text-sm"
            >
              Copy
            </button>
          </div>
        )}

        {copySuccess && (
          <p className="mt-2 text-green-600 font-semibold">{copySuccess}</p>
        )}
      </div>
    </div>
  );
};

export default Shorten;