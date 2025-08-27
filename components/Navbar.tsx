"use client";

import Link from "next/link";
import {
  ChevronDown,
  Search,
  Folder,
  Settings,
  Bookmark,
  FileText,
  Menu,
  TrendingUp,
  UserRound,
} from "lucide-react";
import { useState } from "react";

const exploreCategories = [
  {
    id: "trending",
    name: "Trending",
    icon: TrendingUp,
    subItems: [
      { name: "Portfolio Websites", href: "#" },
      { name: "Free fonts", href: "#" },
      { name: "Animated websites", href: "#" },
      { name: "Sites of the Day", href: "#" },
      { name: "Scrolling", href: "#" },
      { name: "One page design", href: "#" },
      { name: "UI design", href: "#" },
      { name: "E-commerce layouts", href: "#" },
      { name: "Architecture websites", href: "#" },
      { name: "Photography websites", href: "#" },
    ],
  },
  {
    id: "category",
    name: "By Category",
    icon: Folder,
    subItems: [
      { name: "E-commerce", href: "#" },
      { name: "Architecture", href: "#" },
      { name: "Restaurant & Hotel", href: "#" },
      { name: "Design Agencies", href: "#" },
      { name: "Business & Corporate", href: "#" },
      { name: "Fashion", href: "#" },
      { name: "Mobile & Apps", href: "#" },
      { name: "Interaction Design", href: "#" },
      { name: "Illustration", href: "#" },
      { name: "Header Design", href: "#" },
    ],
  },
  {
    id: "technology",
    name: "By Technology",
    icon: Settings,
    subItems: [
      { name: "CSS animations", href: "#" },
      { name: "Wordpress", href: "#" },
      { name: "Shopify", href: "#" },
      { name: "WebGL sites", href: "#" },
      { name: "React Websites", href: "#" },
      { name: "3D websites", href: "#" },
      { name: "Figma", href: "#" },
      { name: "Gsap", href: "#" },
      { name: "Framer", href: "#" },
      { name: "Webflow", href: "#" },
    ],
  },
  {
    id: "collections",
    name: "Collections",
    icon: Bookmark,
    href: "https://www.awwwards.com/collections/",
    subItems: [], // No sub-items for direct link
  },
  {
    id: "blog",
    name: "Blog",
    icon: FileText,
    href: "https://www.awwwards.com/blog/",
    subItems: [], // No sub-items for direct link
  },
];

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("trending"); // Default to 'trending'

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
    setIsMobileMenuOpen(false);
    setActiveCategory("trending"); // Reset to trending when opening
  };

  const closeDropdown = () => {
    setIsDropdownOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setIsDropdownOpen(false);
  };

  const currentSubItems =
    exploreCategories.find((cat) => cat.id === activeCategory)?.subItems || [];

  return (
    <nav className="bg-zinc-200 border-b border-gray-200 relative z-50">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side: Hamburger (mobile), Logo, Nav Links (desktop) */}
          <div className="flex items-center space-x-2 sm:space-x-4 md:space-x-8">
            {/* Mobile Hamburger */}
            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className="text-gray-800 hover:text-gray-600"
                title="Open mobile menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
            {/* Logo */}
            <Link
              href="/"
              className="text-xl sm:text-2xl font-bold font-sans text-black hover:text-gray-700"
            >
              W.
            </Link>
            {/* Navigation Links (Desktop) */}
            <div className="hidden md:flex ml-4 md:ml-10 space-x-3 lg:space-x-5">
              {/* Explore Button (now triggers modal overlay) */}
              <button
                onClick={toggleDropdown}
                className="flex items-center space-x-1 text-gray-900 hover:text-gray-600 font-medium text-sm py-2"
              >
                <span>Explore</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <Link
                href="/directory"
                className="text-gray-900 hover:text-gray-600 font-medium text-sm py-2"
              >
                Directory
              </Link>
              <Link
                href="/academy"
                className="flex items-center space-x-2 text-gray-900 hover:text-gray-600 font-medium text-sm py-2"
              >
                <span>Academy</span>
                <span className="bg-zinc-950 border border-black text-white text-xs px-1.5 py-0.5 rounded">
                  New
                </span>
              </Link>
              <Link
                href="/jobs"
                className="text-gray-900 hover:text-gray-600 font-medium text-sm py-2"
              >
                Jobs
              </Link>
              <Link
                href="/market"
                className="text-gray-900 hover:text-gray-600 font-medium text-sm py-2"
              >
                Market
              </Link>
            </div>
          </div>

          {/* Center: Search Bar (responsive) */}
          {/* Now visible on all screen sizes, flex-1 makes it expand */}
          <div className="flex-1 mx-2 sm:mx-4 md:mx-8 max-w-full">
            <div className="relative w-full">
              <button
                onClick={toggleDropdown} // Clicking search bar also opens dropdown
                className="w-full text-left pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 bg-zinc-300 placeholder-zinc-950 font-light text-zinc-300 flex items-center"
              >
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-700 w-4 h-4" />
                <span className="text-gray-700">Search by Inspiration</span>
              </button>
            </div>
          </div>

          {/* Right side: Auth and Actions */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Desktop Auth Links (Login/Signup always visible, Pro/Submit hidden on sm) */}
            <div className="hidden sm:flex items-center space-x-4">
              <Link
                href="/login"
                className="text-gray-800 hover:text-gray-600 font-medium text-sm"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="text-gray-800 hover:text-gray-600 font-medium text-sm"
              >
                Sign Up
              </Link>
              <Link
                href="https://www.awwwards.com/pro"
                className="hidden md:block bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 font-medium text-sm"
              >
                Be Pro
              </Link>
              <Link
                href="https://www.awwwards.com/submit/"
                className="hidden md:block border border-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-50 font-medium text-sm"
              >
                Submit Website
              </Link>
            </div>
            {/* Mobile Auth Icon (visible only on smallest screens) */}
            <div className="sm:hidden">
              <Link
                href="/login"
                className="text-gray-800 hover:text-gray-600"
                title="Login/Sign Up"
              >
                <UserRound className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Full-screen Overlay with Blur */}
      {isDropdownOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={closeDropdown}
        ></div>
      )}

      {/* Centered Dropdown Panel */}
      {isDropdownOpen && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 bg-white shadow-2xl z-50 p-4 sm:p-8 rounded-xl w-[90%] max-w-5xl">
          {/* Search Bar at the top of the dropdown */}
          <div className="relative mb-6 sm:mb-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by Inspiration"
              className="w-full pl-12 pr-4 py-2 sm:py-3 rounded-lg focus:outline-none text-gray-800 placeholder-gray-400 text-base sm:text-lg bg-zinc-300 font-light"
            />
          </div>
          {/* Two-column navigation */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-x-8 md:gap-x-16 gap-y-4 sm:gap-y-6">
            {/* Left Column: Main Categories */}
            <div className="space-y-2">
              {exploreCategories.map((category) => {
                const Icon = category.icon;
                const isDirectLink =
                  category.href && category.subItems.length === 0;
                const isActive = activeCategory === category.id;

                if (isDirectLink) {
                  return (
                    <Link
                      key={category.id}
                      href={category.href}
                      className={`flex items-center space-x-3 py-2 px-3 text-gray-800 hover:bg-gray-50 rounded font-medium text-sm ${
                        isActive ? "bg-gray-100" : ""
                      }`}
                      onClick={closeDropdown}
                    >
                      {Icon && <Icon className="w-5 h-5" />}
                      <span>{category.name}</span>
                      {category.isNew && (
                        <span className="bg-black text-white text-xs px-1.5 py-0.5 rounded">
                          New
                        </span>
                      )}
                    </Link>
                  );
                } else {
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`flex items-center space-x-3 py-2 px-3 text-gray-800 hover:bg-gray-50 rounded font-medium text-sm w-full text-left ${
                        isActive ? "bg-gray-100" : ""
                      }`}
                    >
                      {Icon && <Icon className="w-5 h-5" />}
                      <span>{category.name}</span>
                    </button>
                  );
                }
              })}
            </div>

            {/* Right Column: Dynamic Sub-list */}
            <div className="space-y-2">
              {currentSubItems.length > 0 ? (
                currentSubItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className="block py-2 px-3 text-gray-800 hover:bg-gray-50 rounded text-xs" // Reduced font size, no icons
                    onClick={closeDropdown}
                  >
                    {item.name}
                  </Link>
                ))
              ) : (
                <div className="py-2 px-3 text-gray-500 text-xs">
                  Select a category on the left.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu Panel (hidden by default, shown when isMobileMenuOpen is true) */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-white z-50 flex flex-col py-6 px-4 overflow-y-auto">
          <div className="flex justify-end mb-6">
            <button
              onClick={toggleMobileMenu}
              className="text-gray-800 hover:text-gray-600"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <div className="space-y-4">
            <Link
              href="/explore"
              className="block text-base text-gray-900 hover:text-gray-600 font-medium py-2"
              onClick={toggleMobileMenu}
            >
              Explore
            </Link>
            <Link
              href="/directory"
              className="block text-base text-gray-900 hover:text-gray-600 font-medium py-2"
              onClick={toggleMobileMenu}
            >
              Directory
            </Link>
            <Link
              href="/academy"
              className="flex items-center space-x-2 text-base text-gray-900 hover:text-gray-600 font-medium py-2"
              onClick={toggleMobileMenu}
            >
              <span>Academy</span>
              <span className="bg-zinc-950 border border-black text-white text-xs px-1.5 py-0.5 rounded">
                New
              </span>
            </Link>
            <Link
              href="/jobs"
              className="block text-base text-gray-900 hover:text-gray-600 font-medium py-2"
              onClick={toggleMobileMenu}
            >
              Jobs
            </Link>
            <Link
              href="/market"
              className="block text-base text-gray-900 hover:text-gray-600 font-medium py-2"
              onClick={toggleMobileMenu}
            >
              Market
            </Link>
            <div className="border-t border-gray-200 pt-4 mt-4 space-y-4">
              <Link
                href="/login"
                className="block text-base text-gray-800 hover:text-gray-600 font-medium py-2"
                onClick={toggleMobileMenu}
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="block text-base text-gray-800 hover:text-gray-600 font-medium py-2"
                onClick={toggleMobileMenu}
              >
                Sign Up
              </Link>
              <Link
                href="https://www.awwwards.com/pro  "
                className="block bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 font-medium text-base text-center"
                onClick={toggleMobileMenu}
              >
                Be Pro
              </Link>
              <Link
                href="https://www.awwwards.com/submit/"
                className="block border border-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-50 font-medium text-base text-center"
                onClick={toggleMobileMenu}
              >
                Submit Website
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
