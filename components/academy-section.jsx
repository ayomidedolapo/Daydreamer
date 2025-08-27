"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function AcademySection() {
  const courses = [
    {
      id: 1,
      imageSrc: "/phone.jpg?height=300&width=400",
      title: "Learn UI Design with Figma from Scratch",
      instructorLabel: "Instructor",
      instructorName: "Daniele Buffa",
      scoreLabel: "Score",
      score: "4.9/5",
      link: "https://www.awwwards.com/academy/course/ui-design-for-beginners-with-figma",
    },
    {
      id: 2,
      imageSrc: "/woman.jpg?height=300&width=400",
      title: "Nordic Design Intensive Course: Complete Branding",
      instructorLabel: "Instructor",
      instructorName: "Hmmmm Creative Studio",
      scoreLabel: "Score",
      score: "5/5",
      link: "https://www.awwwards.com/academy/course/nordic-design-intensive-course-complete-branding",
    },
    {
      id: 3,
      imageSrc: "/smile.webp?height=300&width=400",
      title: "Innovative Web Design in Figma: A Step-by-Step Process",
      instructorLabel: "Instructor",
      instructorName: "Louis Paquet",
      scoreLabel: "Score",
      score: "5/5",
      link: "https://www.awwwards.com/academy/course/innovative-web-design-in-figma-a-step-by-step-process",
    },
  ];

  return (
    <section
      id="academy-section"
      className="w-full py-12 md:py-24 lg:py-32 bg-white text-black"
    >
      <div className="container px-4 md:px-6">
        {/* Top Section: Academy Header */}
        <div className="mb-12 md:mb-16 lg:mb-20 text-left pl-7">
          <p className="text-base text-gray-500 mb-1">Academy</p>
          <h2 className="text-5xl font-bold tracking-tighter mb-0 leading-tight">
            Learn from the <br /> best instructors.
          </h2>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mx-auto">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={course.link}
              className="group block h-full"
            >
              <div className="relative w-full h-full bg-gray-100 overflow-hidden rounded-xl border border-gray-200 transition-colors duration-300">
                <Image
                  src={course.imageSrc || "/placeholder.svg"}
                  alt={`Screenshot of ${course.title} course`}
                  width={400}
                  height={250}
                  className="w-full h-auto object-cover rounded-t-xl"
                />
                <div className="p-6 pt-8 text-left">
                  {" "}
                  {/* Increased top padding */}
                  <h3 className="text-xl font-semibold mb-4 leading-snug">
                    {course.title}
                  </h3>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <div className="relative">
                        <p className="text-sm text-gray-500">
                          {course.instructorLabel}
                        </p>
                      </div>
                      <p className="text-sm font-medium text-gray-800">
                        {course.instructorName}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="relative">
                        <p className="text-sm text-gray-500">
                          {course.scoreLabel}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <p className="text-sm font-medium text-gray-800">
                          {course.score}
                        </p>
                        <ArrowRight className="w-4 h-4 text-gray-500 group-hover:translate-x-1 transition-transform duration-200" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View Academy Link */}
        <div className="mt-16 md:mt-20 lg:mt-24 flex items-center justify-center space-x-2">
          <p className="text-base md:text-lg text-gray-700">
            Choose from over hundreds of courses
          </p>
          <Link
            href="https://www.awwwards.com/academy/"
            className="relative inline-flex items-center text-lg md:text-xl font-semibold text-black group"
          >
            <ArrowRight className="w-5 h-5 mr-1" />
            <span>View Academy</span>
            <span className="absolute left-0 bottom-0 h-0.5 bg-black w-0 group-hover:w-full transition-all duration-300"></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
