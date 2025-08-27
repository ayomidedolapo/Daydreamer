"use client";
import Link from "next/link";
import { ArrowUpRight, Bookmark, ArrowRight } from "lucide-react";

export default function WinnersSection() {
  const nomineeSites = [
    {
      id: 1,
      imageSrc:
        "/mikki.jpg?height=300&width=400&query=Allbirds website screenshot",
      logoSrc: "/man.jpg?height=24&width=24",
      name: "Mikki Sindhunata",
      by: "Mees Verbeme",
      link: "https://www.awwwards.com/sites/mikki-sindhunata",
    },
    {
      id: 2,
      imageSrc:
        "/cerkit.png?height=300&width=400&query=Pomegranate Health website screenshot",
      logoSrc: "/tech.jpg?height=24&width=24",
      name: "Avax.network",
      by: "Wonder Makers",
      link: "https://www.awwwards.com/sites/avax-network-1",
    },
    {
      id: 3,
      imageSrc:
        "/daydream.png?height=300&width=400&query=Emons website screenshot",
      logoSrc: "/day.png?height=24&width=24",
      name: "Daydream Player",
      by: "Bukvity Lorisz",
      link: "https://www.awwwards.com/sites/daydream-player",
    },
    {
      id: 4,
      imageSrc:
        "/vodka.jpg?height=300&width=400&query=Another website screenshot",
      logoSrc: "/vod.jpg?height=24&width=24",
      name: "Site Four",
      by: "Creator Four",
      link: "https://www.awwwards.com/sites/vooban-1",
    },
    {
      id: 5,
      imageSrc:
        "/22.09.2200.jpg?height=300&width=400&query=Yet another website screenshot",
      logoSrc: "/add.png?height=24&width=24",
      name: "Site Five",
      by: "Creator Five",
      link: "https://www.awwwards.com/sites/22-09-2000-he-was-born",
    },
    {
      id: 6,
      imageSrc:
        "/artwhite.png?height=300&width=400&query=Final website screenshot",
      logoSrc: "/trace.jpeg?height=24&width=24",
      name: "Site Six",
      by: "Creator Six",
      link: "https://www.awwwards.com/sites/tracing-art",
    },
  ];
  return (
    <section
      id="winners-section"
      className="w-full py-12 md:py-24 lg:py-32 bg-white text-black"
    >
      <div className="container px-4 md:px-6 text-left">
        {/* Top Section: Winners Header */}
        <div className="mb-12 md:mb-16 lg:mb-20 pl-7">
          <p className="text-base text-gray-500 mb-1">Winners</p> <br />
          <h2 className="text-5xl font-bold tracking-tighter mb-0">
            Recent Sites <br /> of the Day.
          </h2>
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
        {/* View Winners Link */}
        <div className="mt-16 md:mt-20 lg:mt-24 flex items-center justify-center space-x-2">
          <p className="text-base md:text-lg text-gray-700">
            Check out all submitted websites
          </p>
          <Link
            href="https://www.awwwards.com/websites/sites_of_the_day/"
            className="relative inline-flex items-center text-lg md:text-xl font-semibold text-black group"
          >
            <ArrowRight className="w-5 h-5 mr-1" />
            <span>View Winners</span>
            <span className="absolute left-0 bottom-0 h-0.5 bg-black w-0 group-hover:w-full transition-all duration-300"></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
