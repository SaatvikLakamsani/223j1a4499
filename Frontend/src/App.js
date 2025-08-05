import React, { useState } from "react";
import { Log } from "./utils/log";

function App() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleShortenClick = () => {
    if (!originalUrl.trim()) {
      Log("App.js", "WARN", "URLShortener", "Empty input for shortening");
      return;
    }

    const generatedShort = "https://short.ly/" + Math.random().toString(36).substring(2, 7);
    setShortUrl(generatedShort);

    Log("App.js", "INFO", "URLShortener", `Shortened ${originalUrl} to ${generatedShort}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-center">URL Shortener</h1>
        <input
          type="text"
          className="w-full p-2 border rounded mb-4"
          placeholder="Enter a long URL"
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
        />
        <button
          onClick={handleShortenClick}
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
        >
          Shorten URL
        </button>
        {shortUrl && (
          <div className="mt-4 text-center">
            <p className="text-gray-700">Short URL:</p>
            <a href={shortUrl} className="text-blue-500" target="_blank" rel="noopener noreferrer">
              {shortUrl}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
