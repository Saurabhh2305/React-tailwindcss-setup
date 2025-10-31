import React, { useState } from "react";

export default function App() {
  const [likes, setLikes] = useState(0);

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-100 flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-lg p-10 space-y-8 transition-all duration-300 hover:shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">
            🌟 React + Tailwind App
          </h1>
          <span className="text-sm text-gray-500 font-medium">
            Built with ❤️ using Vite
          </span>
        </div>

        {/* Hero Section */}
        <section className="text-center space-y-3">
          <h2 className="text-2xl font-semibold text-indigo-600">
            Welcome to Your Starter App
          </h2>
          <p className="text-gray-600">
            Kickstart your React + Tailwind journey. Edit{" "}
            <code className="bg-gray-100 px-1 py-0.5 rounded text-sm">
              src/App.jsx
            </code>{" "}
            and start creating amazing UIs instantly.
          </p>
        </section>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setLikes((prev) => prev + 1)}
            className="px-5 py-2 rounded-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-all"
          >
            ❤️ Likes: {likes}
          </button>
          <a
            href="https://react.dev"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 rounded-full bg-gray-100 hover:bg-gray-200 font-medium transition-all"
          >
            React Docs
          </a>
          <a
            href="https://tailwindcss.com/docs"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2 rounded-full bg-gray-100 hover:bg-gray-200 font-medium transition-all"
          >
            Tailwind Docs
          </a>
        </div>

        {/* Footer */}
        <footer className="pt-4 border-t text-center text-sm text-gray-500">
          Created by <span className="font-semibold">You</span> 🚀 | Happy
          Coding!
        </footer>
      </div>
    </main>
  );
}
