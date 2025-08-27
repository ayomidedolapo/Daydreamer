"use client";

import Link from "next/link";

export default function BottomNavigationBar() {
  return (
    // Hidden by default (on small screens), and becomes flex on medium screens and up
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 p-4 hidden md:flex justify-center"
      aria-label="Main Page Navigation"
    >
      <div className="bg-gray-800 rounded-2xl p-2 flex items-center justify-between gap-2 overflow-x-auto max-w-full sm:max-w-fit mx-auto shadow-lg">
        {/* W. Button */}
        <Link
          href="#top" // Link to the top of the page
          className="bg-gray-900 text-white px-4 py-4 rounded-lg text-sm font-medium flex-shrink-0 hover:bg-gray-700 transition-colors duration-200"
          aria-label="Go to top of page"
        >
          W.
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-2 flex-nowrap">
          <Link
            href="#nominees-section"
            className="bg-gray-700 text-white px-4 py-4 rounded-lg text-sm font-medium flex-shrink-0 hover:bg-gray-600 transition-colors duration-200"
          >
            Nominees
          </Link>
          <Link
            href="#academy-section"
            className="bg-gray-700 text-white px-4 py-4 rounded-lg text-sm font-medium flex-shrink-0 hover:bg-gray-600 transition-colors duration-200"
          >
            Courses
          </Link>
          <Link
            href="#collections-section"
            className="bg-gray-700 text-white px-4 py-4 rounded-lg text-sm font-medium flex-shrink-0 hover:bg-gray-600 transition-colors duration-200"
          >
            Collections
          </Link>
          <Link
            href="#shuffle-section"
            className="bg-gray-700 text-white px-4 py-4 rounded-lg text-sm font-medium flex-shrink-0 hover:bg-gray-600 transition-colors duration-200"
          >
            Directory
          </Link>
          <Link
            href="#product-showcase-section"
            className="bg-gray-700 text-white px-4 py-4 rounded-lg text-sm font-medium flex-shrink-0 hover:bg-gray-600 transition-colors duration-200"
          >
            Market
          </Link>
        </div>

        {/* Visit Sotd. Button */}
        <Link
          href="#winners-section"
          className="bg-gray-200 text-gray-900 px-4 py-4 rounded-lg text-sm font-medium flex-shrink-0 hover:bg-gray-300 transition-colors duration-200"
        >
          Visit Sotd.
        </Link>
      </div>
    </nav>
  );
}
