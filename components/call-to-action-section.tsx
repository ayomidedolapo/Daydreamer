import Image from "next/image";
import Link from "next/link";

export default function CallToActionSection() {
  const ctaItems = [
    {
      id: 1,
      preHeading: "Share your work",
      heading: "Submit your website for visibility and recognition",
      buttonText: "Submit Website",
      buttonLink: "https://www.awwwards.com/submit/",
      faqText: "Got questions? Read our ",
      faqLinkText: "FAQs",
      link: "https://www.awwwards.com/submit/", // Changed from faqLink to link
      imageSrc: "/office.jpg?height=500&width=700",
    },
    {
      id: 2,
      preHeading: "Be a member",
      heading: "Get access to special pro features",
      buttonText: "Be Pro",
      buttonLink: "https://www.awwwards.com/plans/user-plans",
      faqText: "Got questions? Read our ",
      faqLinkText: "FAQs",
      link: "https://www.awwwards.com/plans/user-plans", // Changed from faqLink to link
      imageSrc: "/awwwa.jpg?height=500&width=700",
    },
  ];

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-white text-black">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mx-auto">
          {ctaItems.map((item) => (
            <div
              key={item.id}
              className="relative w-full h-[500px] rounded-xl overflow-hidden shadow-lg"
            >
              {/* Background Image */}
              <Image
                src={item.imageSrc || "/placeholder.svg"}
                alt={item.heading}
                fill
                className="object-cover z-0"
              />
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/20 z-10"></div>
              {/* Content */}
              <div className="relative z-20 p-8 flex flex-col h-full justify-between">
                {/* Top Content */}
                <div className="flex flex-col items-start">
                  <p className="text-sm text-gray-400 mb-4">
                    {item.preHeading}
                  </p>
                  <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-8">
                    {item.heading}
                  </h2>
                  <Link
                    href={item.buttonLink}
                    className="inline-flex items-center justify-center px-8 py-3 border border-white text-white rounded-md text-base font-semibold hover:bg-white hover:text-black transition-colors"
                  >
                    {item.buttonText}
                  </Link>
                </div>
                {/* Bottom Content */}
                <div className="text-right text-sm text-gray-400 mt-auto">
                  {item.faqText}
                  <Link
                    href={item.link} // Now correctly using item.link
                    className="relative inline-block group"
                  >
                    <span className="group-hover:underline">
                      {item.faqLinkText}
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
