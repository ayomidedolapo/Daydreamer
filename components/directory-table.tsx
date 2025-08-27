"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function DirectoryTable() {
  const directoryItems = [
    {
      id: 1,
      logoSrc: "/tech.jpg",
      name: "Josephmark",
      isPro: true,
      profile: "Agency",
      awards: 2,
      categories: "Branding, Digital",
      link: "https://www.awwwards.com/directory/josephmark",
    },
    {
      id: 2,
      logoSrc: "/sudio.png",
      name: "bagemono.inc.",
      isPro: true,
      profile: "Studio",
      awards: 17,
      categories: "Web Design, UI/UX",
      link: "https://www.awwwards.com/directory/bagemono-inc",
    },
  ];
  return (
    <section className="p-4 sm:p-6 md:p-8 bg-white text-black">
      <div className="container max-w-7xl mx-auto">
        {/* Table Header - Hidden on small screens, visible on md and up */}
        <div className="hidden md:grid grid-cols-[1.5fr_1fr_0.5fr_1fr_0.5fr] gap-4 pb-4 text-gray-500 border-b border-dotted border-gray-300">
          <p className="font-medium">Name</p>
          <p className="font-medium">Profile</p>
          <p className="font-medium">Awards</p>
          <p className="font-medium">Categories</p>
          <p className="font-medium text-right">Action</p>{" "}
          {/* Added header for the button column */}
        </div>

        {/* Table Rows */}
        {directoryItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-col md:grid md:grid-cols-[1.5fr_1fr_0.5fr_1fr_0.5fr] gap-4 py-6 border-b border-dotted border-gray-300 items-center"
          >
            {/* Name, Logo, PRO tag */}
            <div className="flex items-center space-x-3 w-full md:w-auto">
              <Image
                src={item.logoSrc || "/placeholder.svg"}
                alt={`${item.name} logo`}
                width={32}
                height={32}
                className="rounded-full flex-shrink-0"
              />
              <Link
                href={item.link}
                className="relative inline-flex items-center group"
              >
                <span className="font-medium text-base md:text-lg">
                  {item.name}
                </span>
                <span className="absolute left-0 bottom-0 h-0.5 bg-black w-0 group-hover:w-full transition-all duration-300"></span>
              </Link>
              {item.isPro && (
                <span className="text-xs bg-gray-200 text-gray-700 px-1 py-0.5 rounded ml-2">
                  PRO
                </span>
              )}
            </div>

            {/* Profile */}
            <p className="text-gray-700 text-base md:text-lg w-full md:w-auto">
              <span className="md:hidden font-medium text-gray-500">
                Profile:{" "}
              </span>
              {item.profile}
            </p>

            {/* Awards */}
            <p className="text-gray-700 text-base md:text-lg w-full md:w-auto">
              <span className="md:hidden font-medium text-gray-500">
                Awards:{" "}
              </span>
              {item.awards}
            </p>

            {/* Categories */}
            <p className="text-gray-700 text-base md:text-lg w-full md:w-auto">
              <span className="md:hidden font-medium text-gray-500">
                Categories:{" "}
              </span>
              {item.categories}
            </p>

            {/* View Button */}
            <div className="flex justify-start md:justify-end w-full md:w-auto mt-4 md:mt-0">
              <Link
                href={item.link}
                className="rounded-md px-6 py-2 text-base bg-transparent border border-gray-300 text-black hover:bg-gray-100 w-full text-center md:w-auto"
              >
                View
              </Link>
            </div>
          </div>
        ))}

        {/* Bottom Link */}
        <div className="mt-16 md:mt-20 lg:mt-24 flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-2">
          <p className="text-base md:text-sm text-gray-700 text-center sm:text-left">
            Connect with over 5,717 Agencies and professionals
          </p>
          <Link
            href="https://www.awwwards.com/directory/"
            className="relative inline-flex items-center text-base md:text-lg font-semibold text-black group"
          >
            <ArrowRight className="w-4 h-4 mr-1" />
            <span className="text-sm">View Directory</span>
            <span className="absolute left-0 bottom-0 h-0.5 bg-black w-0 group-hover:w-full transition-all duration-300"></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
