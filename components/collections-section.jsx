"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bookmark, ArrowUpRight } from "lucide-react";

export default function CollectionsSection() {
  const collectionItems = [
    {
      id: 1,
      imageSrc: "/leftpic.jpg?height=400&width=600",
      title: "Transitions",
      crescentLogos: [
        "/1.jpg?height=24&width=24",
        "/2.jpg?height=24&width=24",
        "/3.png?height=24&width=24",
      ],
      count: "+193",
      link: "https://www.awwwards.com/awwwards/collections/transitions/",
    },
    {
      id: 2,
      imageSrc: "/rightpic.png?height=400&width=600",
      title: "WebGL Animations",
      crescentLogos: [
        "/1.jpg?height=24&width=24",
        "/2.jpg?height=24&width=24",
        "/4.jpg?height=24&width=24",
      ],
      count: "+198",
      link: "https://www.awwwards.com/du-haihang/collections/webgl-animations/",
    },
  ];

  return (
    <section
      id="collections-section"
      className="w-full py-12 md:py-24 lg:py-32 bg-white text-black"
    >
      <div className="container px-4 md:px-6">
        {/* Top Section: Collections Header */}
        <div className="mb-12 md:mb-16 lg:mb-20 text-left">
          <p className="text-base text-gray-500 mb-1">Collections</p>
          <h2 className="text-5xl font-bold tracking-tighter mb-0 leading-tight">
            Explore a wide <br /> variety of collections.
          </h2>
        </div>

        {/* Collection Items Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mx-auto">
          {collectionItems.map((item) => (
            <div key={item.id} className="group block h-full">
              <div className="relative w-full h-full overflow-hidden">
                {" "}
                {/* Removed rounded-xl and border */}
                {/* Only the image is a link, with overlay and its own border/rounding */}
                <Link href={item.link} className="block w-full h-auto relative">
                  <Image
                    src={item.imageSrc || "/placeholder.svg"}
                    alt={`Screenshot of ${item.title} collection`}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover rounded-xl border border-gray-200" // Added rounded-xl and border here
                  />
                  {/* Overlay content on hover */}
                  <div className="absolute inset-0 bg-black/50 flex flex-col opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 rounded-xl">
                    {" "}
                    {/* Added rounded-xl to overlay */}
                    {/* Title bottom left, icons bottom right */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end w-full">
                      <p className="text-white text-lg font-semibold text-left">
                        {item.title}
                      </p>
                      <div className="flex space-x-2 pr-7">
                        <Bookmark className="w-7 h-7 text-white hover:text-gray-300 cursor-pointer" />
                        <ArrowUpRight className="w-7 h-7 text-white hover:text-gray-300 cursor-pointer" />
                      </div>
                    </div>
                  </div>
                </Link>
                {/* Content below the image, NOT part of the link or overlay */}
                <div className="p-6 text-left">
                  <div className="flex items-center flex-nowrap overflow-hidden">
                    <h3 className="text-xl font-semibold leading-snug flex-shrink-0 whitespace-nowrap overflow-hidden text-ellipsis mr-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 flex-shrink-0 mr-2">
                      followed by
                    </p>
                    <div className="flex -space-x-2 flex-shrink-0">
                      {item.crescentLogos.map((logo, index) => (
                        <Image
                          key={index}
                          src={logo || "/placeholder.svg"}
                          alt={`Crescent icon ${index + 1}`}
                          width={24}
                          height={24}
                          className="rounded-full border-2 border-gray-100"
                        />
                      ))}
                    </div>
                    <p className="text-sm font-medium text-gray-800 ml-4 flex-shrink-0">
                      {item.count}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View Collections Link */}
        <div className="mt-16 md:mt-20 lg:mt-24 flex items-center justify-center space-x-2">
          <p className="text-base md:text-lg text-gray-700">
            Choose from over hundreds of courses
          </p>
          <Link
            href="https://www.awwwards.com/collections/"
            className="relative inline-flex items-center text-lg md:text-xl font-semibold text-black group"
          >
            <ArrowRight className="w-5 h-5 mr-1" />
            <span>View Collections</span>
            <span className="absolute left-0 bottom-0 h-0.5 bg-black w-0 group-hover:w-full transition-all duration-300"></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
