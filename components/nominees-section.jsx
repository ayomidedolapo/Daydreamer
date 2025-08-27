"use client";
import Link from "next/link";
import { ArrowUpRight, Bookmark, ArrowRight } from "lucide-react";

export default function NomineesSection() {
  const nomineeSites = [
    {
      id: 1,
      imageSrc:
        "/ablind2.jpg?height=300&width=400&query=Allbirds website screenshot",
      logoSrc: "/ablind.png?height=24&width=24",
      name: "Allbirds",
      by: "Pattern",
      link: "https://www.awwwards.com/sites/allbirds",
    },
    {
      id: 2,
      imageSrc:
        "/images/health.jpg?height=300&width=400&query=Pomegranate Health website screenshot",
      logoSrc: "/well.jpg?height=24&width=24",
      name: "Pomegranate Health",
      by: "Wondermake",
      link: "https://www.awwwards.com/sites/pomegranate-health",
    },
    {
      id: 3,
      imageSrc:
        "/shipping.jpg?height=300&width=400&query=Emons website screenshot",
      logoSrc: "/bws.jpg?height=24&width=24",
      name: "Emons",
      by: "BWS",
      link: "https://www.awwwards.com/sites/emons",
    },
  ];

  return (
    <section
      id="nominees-section"
      className="w-full py-12 md:py-24 lg:py-32 bg-white text-black"
    >
      <div className="container px-4 md:px-6 text-center">
        {/* Top Section: Latest Nominees Header */}
        <div className="mb-12 md:mb-16 lg:mb-20">
          <p className="text-sm md:text-base text-gray-500 mb-2">Latest</p>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-4">
            NOMINEES
          </h2>
          <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto">
            Vote for the latest websites on awwwards
          </p>
        </div>
        {/* Nominee Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mx-auto">
          {nomineeSites.map((site) => (
            <Link key={site.id} href={site.link} className="group block">
              {/* Image Container with border/shadow */}
              <div className="relative w-full h-52 sm:h-64 md:h-72 lg:h-80 bg-gray-100 flex items-center justify-center overflow-hidden rounded-xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <img
                  src={site.imageSrc || "/placeholder.svg"}
                  alt={`Screenshot of ${site.name} website`}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Overlay content on hover */}
                <div className="absolute inset-0 bg-black/50 flex flex-col opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
                  {/* Vote button at the center */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <button className="bg-white text-black px-8 py-3 rounded-md font-semibold text-base flex items-center hover:bg-zinc-800 hover:text-white transition-colors">
                      Vote <ArrowRight className="w-5 h-5 ml-2" />
                    </button>
                  </div>
                  {/* Site name bottom left, icons bottom right */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end w-full">
                    <p className="text-white text-lg font-semibold text-left">
                      {site.name}
                    </p>
                    <div className="flex space-x-2 pr-7">
                      <Bookmark className="w-7 h-7 text-white hover:text-gray-300 cursor-pointer" />
                      <ArrowUpRight className="w-7 h-7 text-white hover:text-gray-300 cursor-pointer" />
                    </div>
                  </div>
                </div>
              </div>
              {/* Info below image - separate from border/shadow */}
              <div className="flex items-center justify-start p-4 bg-white">
                {/* Combined site name, logo, and by creator */}
                <div className="flex items-center space-x-2">
                  <span className="text-base font-medium text-gray-800">
                    {site.name}
                  </span>
                  <img
                    src={site.logoSrc || "/placeholder.svg"}
                    alt={`${site.name} logo`}
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                  <Link
                    href={site.link}
                    className="relative inline-flex items-center text-sm text-gray-500 group"
                  >
                    <span>by {site.by}</span>
                    <span className="absolute left-0 bottom-0 h-0.5 bg-gray-500 w-0 group-hover:w-full transition-all duration-300"></span>
                  </Link>
                </div>
              </div>
            </Link>
          ))}
        </div>
        {/* View Nominees Link */}
        <div className="mt-16 md:mt-20 lg:mt-24 flex items-center justify-center space-x-2">
          <p className="text-base md:text-lg text-gray-700">
            Check out all submitted websites
          </p>
          <Link
            href="https://www.awwwards.com/websites/nominees/"
            className="relative inline-flex items-center text-lg md:text-xl font-semibold text-black group"
          >
            <ArrowRight className="w-5 h-5 mr-1" />
            <span>View Nominees</span>
            <span className="absolute left-0 bottom-0 h-0.5 bg-black w-0 group-hover:w-full transition-all duration-300"></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
