"use client";

import Link from "next/link";
import Image from "next/image";

export default function ShuffleSection() {
  const shuffleItems = [
    {
      id: 1,
      logoSrc: "/rightlogo.png",
      imageSrc: "/i.jpg", // Using a placeholder that matches the image aspect ratio
      title: "Zajno",
      location: "International",
      worksCount: 40,
      website: "zajno.com",
      awards: 35,
      link: "https://www.awwwards.com/websites/zajno",
    },
    {
      id: 2,
      logoSrc: "/leftlogo.png",
      imageSrc: "/ii.png",
      title: "Patientfy",
      location: "International",
      worksCount: 1,
      website: "patientfy.com",
      awards: 0,
      link: "https://www.awwwards.com/websites/patientfy",
    },
  ];
  return (
    <section
      id="shuffle-section"
      className="w-full py-12 md:py-24 lg:py-32 bg-white text-black"
    >
      <div className="container px-4 md:px-6 text-center">
        <p className="text-base text-gray-500 mb-2">Directory</p>
        <h2 className="text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-4 flex items-center justify-center">
          W.CREATORS
        </h2>
        <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto">
          Active creators in your country.
        </p>
      </div>
      <br />
      <br />
      <div className="container px-4 md:px-6">
        {/* Responsive grid for shuffle items: 1 column on small, 2 on medium/large */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mx-auto">
          {shuffleItems.map((item) => (
            <div key={item.id} className="group block">
              {/* Card container with responsive padding */}
              <div className="relative w-full bg-zinc-800 overflow-hidden rounded-xl p-4 sm:p-6 md:p-8 pb-6">
                {/* Top section: Logo and Main Image using Flexbox */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4">
                  {/* Logo */}
                  <Image
                    src={item.logoSrc || "/placeholder.svg"}
                    alt={`${item.title} logo`}
                    width={40}
                    height={40}
                    className="rounded-full flex-shrink-0 mb-4 sm:mb-0"
                  />
                  {/* Main Image - now responsive and fills available space */}
                  <Link
                    href={item.link}
                    className="block relative w-full sm:w-[calc(100%-64px)] aspect-[4/3] sm:ml-4" // Adjusted width and margin for responsiveness
                  >
                    <Image
                      src={item.imageSrc || "/placeholder.svg"}
                      alt={`Screenshot of ${item.title} website`}
                      fill // Fill the parent container
                      objectFit="cover" // Cover the area, cropping if necessary
                      className="rounded-md"
                    />
                  </Link>
                </div>

                {/* Pagination dots - aligned with the right of the image's column */}
                <div className="flex justify-end space-x-2 mt-4">
                  <span className="w-2 h-2 rounded-full bg-white" />
                </div>

                {/* Content below image */}
                {/* Parent container for the two bottom columns */}
                <div className="flex flex-col sm:flex-row justify-between w-full mt-8">
                  {/* Left column text (International, Zajno, website) - now consistently left-aligned */}
                  <div className="flex flex-col text-left items-start mb-4 sm:mb-0 w-full sm:w-auto">
                    <p className="text-xs sm:text-sm md:text-base text-gray-400 mb-2">
                      {item.location}
                    </p>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-400">{item.website}</p>
                  </div>
                  {/* Right column text (Works count and awards) - left-aligned on mobile, right-aligned on larger screens */}
                  <div className="flex flex-col text-left items-start sm:items-end sm:text-right w-full sm:w-auto">
                    {/* Works count square */}
                    <div className="bg-zinc-700 text-white px-4 py-2 rounded-md text-center mb-2">
                      <p className="text-xs font-medium leading-none">Works</p>
                      <p className="text-xl font-bold leading-none">
                        {item.worksCount}
                      </p>
                    </div>
                    <p className="text-sm text-gray-400">
                      {item.awards} awards
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
