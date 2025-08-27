"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";

export default function ProductShowcaseSection() {
  const products = [
    {
      id: 1,
      type: "image",
      mediaSrc: "/niki.jpg?height=400&width=600",
      title: "Nakula - Bold Design Studio",
      category: "Digital Product",
      creator: "Velox Themes",
      price: "129",
      currency: "USD",
      link: "https://www.awwwards.com/market/product_6887370f538d0854939726",
    },
    {
      id: 2,
      type: "video",
      mediaSrc: "part.mp4", // Placeholder video
      title: "particlesGL",
      category: "Digital Product",
      creator: "NaughtyDuk",
      price: "52.5",
      currency: "EUR",
      link: "https://www.awwwards.com/market/product_68851ec82cb1a121197057",
    },
    {
      id: 3,
      type: "image",
      mediaSrc: "/learn.jpg?height=400&width=600",
      title: "StudyFlow - Framer Template",
      category: "Digital Product",
      creator: "Dmytri Ivanov",
      price: "69",
      currency: "USD",
      link: "https://www.awwwards.com/market/product_6883361619adb667566113",
    },
  ];

  const videoRefs = useRef<HTMLVideoElement[]>([]);

  const handleMouseEnter = (index: number) => {
    if (videoRefs.current[index]) {
      videoRefs.current[index].play();
    }
  };

  const handleMouseLeave = (index: number) => {
    if (videoRefs.current[index]) {
      videoRefs.current[index].pause();
      videoRefs.current[index].currentTime = 0; // Reset video to start
    }
  };

  return (
    <section
      id="product-showcase-section"
      className="w-full py-20 bg-white text-black"
    >
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mx-auto">
          {products.map((product, index) => {
            return (
              <div
                key={product.id}
                className="group flex flex-col rounded-xl overflow-hidden shadow-lg bg-white"
              >
                {/* Media Container (Image or Video) */}
                <div className="relative w-full h-64 md:h-72 lg:h-80 overflow-hidden rounded-t-xl">
                  {product.type === "image" ? (
                    <Image
                      src={product.mediaSrc || "/placeholder.svg"}
                      alt={`Screenshot of ${product.title}`}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <video
                      ref={(el) => {
                        if (el) videoRefs.current[index] = el;
                      }}
                      src={product.mediaSrc}
                      muted
                      loop
                      playsInline
                      preload="auto" // Prevents preloading to save bandwidth
                      className="w-full h-full object-cover"
                      onMouseEnter={() => handleMouseEnter(index)}
                      onMouseLeave={() => handleMouseLeave(index)}
                    />
                  )}
                </div>

                {/* Details Section */}
                <div className="p-8 flex flex-col flex-grow">
                  {" "}
                  {/* Increased padding here */}
                  <p className="text-sm text-gray-500 mb-2">
                    {product.category}
                  </p>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {product.title}
                  </h3>
                  {/* Separator Line */}
                  <div className="border-t border-dotted border-gray-300 my-4"></div>
                  {/* Creator and Price Row */}
                  <div className="flex justify-between items-center text-sm text-gray-500 mb-6">
                    <span>
                      By{" "}
                      <span className="font-semibold text-gray-800">
                        {product.creator}
                      </span>
                    </span>
                    <span>
                      from{" "}
                      <span className="text-xl font-bold text-gray-900">
                        {product.price}
                      </span>{" "}
                      <span className="text-sm font-medium text-gray-500">
                        {product.currency}
                      </span>
                    </span>
                  </div>
                  <div className="border-t border-dotted border-gray-300 my-4"></div>
                  {/* View Product Link */}
                  <Link
                    href={product.link}
                    className="inline-flex items-center text-lg font-semibold text-black group mt-auto justify-between"
                  >
                    {" "}
                    {/* Increased font size, added justify-between */}
                    <span>View Product</span>
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />{" "}
                    {/* Increased icon size, moved to right, added hover effect */}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-16 md:mt-20 lg:mt-24 flex items-center justify-center space-x-2">
          <p className="text-base md:text-lg text-gray-700">
            Browse specially curated products
          </p>
          <Link
            href="https://www.awwwards.com/websites/sites_of_the_day/"
            className="relative inline-flex items-center text-lg md:text-xl font-semibold text-black group"
          >
            <ArrowRight className="w-5 h-5 mr-1" />
            <span>View Market</span>
            <span className="absolute left-0 bottom-0 h-0.5 bg-black w-0 group-hover:w-full transition-all duration-300"></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
