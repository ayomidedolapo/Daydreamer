import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function BlogSection() {
  const blogPosts = [
    {
      id: 1,
      imageSrc: "/shop.jpg?height=200&width=300",
      altText: "Abstract pattern for blog post 1",
      title: "Shopify vs WooCommerce: What's the better?",
      description:
        "What's the best website builder for an e-commerce? In the world of eCommerce, choosing the right platform can mean the difference between success...",
      link: "https://www.awwwards.com/shopify-vs-woocommerce.html",
    },
    {
      id: 2,
      imageSrc: "/font.jpg?height=200&width=300",
      altText: "Abstract pattern for blog post 2",
      title: "100 Best Free Fonts for Designers in 2025",
      description:
        "Typography is currently playing a central role in web design, with progressive improvements like Variable Fonts, CSS Shapes, FlexBox",
      link: "https://www.awwwards.com/best-free-fonts.html",
    },
    {
      id: 3,
      imageSrc: "/grad.jpg?height=200&width=300",
      altText: "Abstract pattern for blog post 3",
      title: "Trendy Gradients in Web Design",
      description:
        "This year we have seen many&nbsp;multicolored gradients with vibrant color palettes and irregular shapes with blur and distortion effects. Gradients...",
      link: "https://www.awwwards.com/gradients-in-web-design-elements.html",
    },
    {
      id: 4,
      imageSrc: "/para.jpg?height=200&width=300",
      altText: "Abstract pattern for blog post 4",
      title: "30 Great Websites with Parallax Scrolling",
      description:
        "The parallax effect has been around for years in classic video games, but it&nbsp;became a trend in the web design world. This cool effect is...",
      link: "https://www.awwwards.com/30-great-websites-with-parallax-scrolling.html",
    },
  ];

  return (
    <div className="w-full py-12 md:py-24 lg:py-32 bg-white">
      <div className="container px-4 md:px-6 text-left">
        {/* Top Section: Blog Header */}
        <div className="mb-12 md:mb-16 lg:mb-20 pl-7">
          <p className="text-base text-gray-500 mb-1">Blog</p> <br />
          <h2 className="text-5xl font-bold text-black tracking-tighter mb-0">
            Explore these <br /> popular posts.
          </h2>
        </div>
        {/* Blog Post Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              href={post.link}
              className="group relative overflow-hidden rounded-lg shadow-lg flex flex-col" // Added flex-col to ensure content stacks
            >
              <Image
                src={post.imageSrc || "/placeholder.svg"}
                alt={post.altText}
                width={450}
                height={450} // Increased image height significantly
                className="object-cover w-full h-96 mb-6 rounded-2xl" // Increased h- and mb- for more space
              />
              <div className="p-8 py-2 pb-10 flex-grow">
                {" "}
                {/* Increased padding and added flex-grow */}
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-950">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                  {" "}
                  {/* Increased margin-top for space between title and description */}
                  {post.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-16 md:mt-20 lg:mt-24 flex items-center justify-center space-x-2">
          <p className="text-base md:text-lg text-gray-700">
            Browse all aticles
          </p>
          <Link
            href="https://www.awwwards.com/websites/sites_of_the_day/"
            className="relative inline-flex items-center text-lg md:text-xl font-semibold text-black group"
          >
            <ArrowRight className="w-5 h-5 mr-1" />
            <span>View Blog</span>
            <span className="absolute left-0 bottom-0 h-0.5 bg-black w-0 group-hover:w-full transition-all duration-300"></span>
          </Link>
        </div>
      </div>
    </div>
  );
}
