"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// Array of 5 real Awwwards sites that will rotate daily
const SITES_DATA = [
  {
    id: "pop-up-10-ans-la-rosee",
    title: "POP-UP 10\nANS LA ROSÉE",
    url: "https://www.awwwards.com/sites/pop-up-10-ans-la-rosee",
    score: "7.41",
    authors: [
      {
        name: "Hervé Studio",
        url: "https://www.awwwards.com/HerveStudio/",
        initial: "H",
        isPro: true,
      },
      {
        name: "Tommy Cornilleau",
        url: "https://www.awwwards.com/tommy-cornilleau/",
        initial: "T",
      },
    ],
    image: "/images/pop-up-la-rosee.jpg",
  },
  {
    id: "pomegranate-health",
    title: "POMEGRANATE\nHEALTH",
    url: "https://www.awwwards.com/sites/pomegranate-health",
    score: "8.85", // Inferred score
    authors: [
      {
        name: "Pomegranate Team",
        url: "https://www.awwwards.com/", // Placeholder Awwwards URL
        initial: "P",
        isPro: true,
      },
    ],
    image: "/images/health.jpg", // You'll add this image
  },
  {
    id: "daydream-player",
    title: "DAYDREAM\nPLAYER",
    url: "https://www.awwwards.com/sites/daydream-player",
    score: "8.70", // Inferred score
    authors: [
      {
        name: "Daydream Studio",
        url: "https://www.awwwards.com/", // Placeholder Awwwards URL
        initial: "D",
        isPro: true,
      },
    ],
    image: "/images/daydream.jpg", // You'll add this image
  },
  {
    id: "the-boat-interactive",
    title: "THE BOAT\nINTERACTIVE",
    url: "https://www.awwwards.com/sites/the-boat",
    score: "8.45",
    authors: [
      {
        name: "SBS Australia",
        url: "https://www.awwwards.com/sbs-australia/",
        initial: "S",
        isPro: true,
      },
      {
        name: "Submarine Channel",
        url: "https://www.awwwards.com/submarine-channel/",
        initial: "🚢",
      },
    ],
    image: "/images/The-Boat-1.jpg",
  },
  {
    id: "patatap-interactive",
    title: "PATATAP\nSOUND KIT",
    url: "https://www.awwwards.com/sites/patatap",
    score: "8.23",
    authors: [
      {
        name: "Jono Brandel",
        url: "https://www.awwwards.com/jono-brandel/",
        initial: "J",
        isPro: true,
      },
      {
        name: "Lullatone",
        url: "https://www.awwwards.com/lullatone/",
        initial: "L",
      },
    ],
    image: "/images/PATATAP-SITE-DESIGN.jpg",
  },
];

// Function to get today's site based on current date
const getTodaysSite = () => {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24
  );
  const siteIndex = dayOfYear % SITES_DATA.length;

  const selectedSite = SITES_DATA[siteIndex];

  // Add today's date to the selected site
  return {
    ...selectedSite,
    date: today.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
  };
};

export default function PopUp10AnsLaRosee() {
  const [siteData, setSiteData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call with a small delay to make it feel real
    const loadTodaysSite = async () => {
      try {
        // Add a small delay to simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800));

        const todaysSite = getTodaysSite();
        setSiteData(todaysSite);
      } catch (error) {
        console.error("Error loading site data:", error);
        // Fallback to first site if something goes wrong
        setSiteData({
          ...SITES_DATA[0],
          date: new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }),
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadTodaysSite();
  }, []);

  if (isLoading) {
    return (
      <div className="bg-zinc-200 flex flex-col justify-center items-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
        <p className="mt-4 text-gray-600">Loading today's Site of the Day...</p>
      </div>
    );
  }

  if (!siteData) return null;

  return (
    <div className="bg-zinc-200 flex flex-col">
      <Link
        href={siteData.url || "#"}
        className="block cursor-pointer group"
        target="_blank"
        rel="noopener noreferrer"
      >
        {/* Header */}
        <header className="flex justify-center items-center py-4">
          <div className="flex items-center space-x-4 text-sm text-gray-600 py-10">
            <span>Site of the Day</span>
            <span className="border border-gray-800 rounded px-2 py-1">
              {siteData.date}
            </span>
            <span>Score {siteData.score} of 10</span>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex justify-center items-center pb-10">
          <div className="text-center max-w-5xl">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-black leading-tight tracking-tight mb-12 whitespace-pre-line">
              {siteData.title}
            </h1>

            {/* Author Credits */}
            <div className="flex justify-center items-center space-x-8 text-sm mb-12">
              {siteData.authors.map((author, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">
                      {author.initial}
                    </span>
                  </div>
                  <Link
                    href={author.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 relative group/author hover:text-black transition-colors duration-300"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {author.name}
                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-black transition-all duration-300 group-hover/author:w-full"></span>
                  </Link>
                  {author.isPro && (
                    <span className="bg-gray-800 text-white px-2 py-1 text-xs rounded">
                      PRO
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* Image - Increased height */}
        <div className="w-full px-4 pb-8">
          <div className="w-full h-[500px] md:h-[700px] lg:h-[800px] bg-white rounded-2xl shadow-lg border border-gray-300 flex items-center justify-center overflow-hidden">
            <img
              src={
                siteData.image ||
                "/placeholder.svg?height=800&width=1200&text=Site Preview"
              }
              alt={siteData.title}
              className="w-full h-full object-cover rounded-2xl"
              onError={(e) => {
                e.target.src =
                  "/placeholder.svg?height=800&width=1200&text=Site Preview";
              }}
            />
          </div>
        </div>
      </Link>
    </div>
  );
}
