import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white py-12 md:py-16 lg:py-20 text-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logo at the top-left */}
        <div className="mb-8">
          <Link
            href="#"
            className="text-2xl font-bold tracking-tight"
            aria-label="Home"
          >
            W.
          </Link>
        </div>

        {/* Navigation Columns, starting below the logo */}
        {/* Added sm:grid-cols-3 for better responsiveness on medium screens */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 md:gap-12 lg:gap-16">
          <nav aria-label="Company Links" className="grid gap-2">
            <Link href="#" className="text-sm font-medium hover:underline">
              Websites
            </Link>
            <Link href="#" className="text-sm font-medium hover:underline">
              Collections
            </Link>
            <Link href="#" className="text-sm font-medium hover:underline">
              Elements
            </Link>
          </nav>
          <nav aria-label="Career Links" className="grid gap-2">
            <Link href="#" className="text-sm font-medium hover:underline">
              Academy
            </Link>
            <Link href="#" className="text-sm font-medium hover:underline">
              Jobs
            </Link>
            <Link href="#" className="text-sm font-medium hover:underline">
              Market
            </Link>
          </nav>
          <nav aria-label="Event Links" className="grid gap-2">
            <Link href="#" className="text-sm font-medium hover:underline">
              Directory
            </Link>
            <Link href="#" className="text-sm font-medium hover:underline">
              Conferences
            </Link>
          </nav>
          <nav aria-label="Support Links" className="grid gap-2">
            <Link href="#" className="text-sm font-medium hover:underline">
              FAQs
            </Link>
            <Link href="#" className="text-sm font-medium hover:underline">
              About Us
            </Link>
            <Link href="#" className="text-sm font-medium hover:underline">
              Contact Us
            </Link>
          </nav>
        </div>

        {/* Separator */}
        <div className="mt-12 mb-8 border-t border-dotted border-gray-300" />

        {/* Bottom Section: Legal and Social Links */}
        {/* Adjusted flex behavior for better wrapping on smaller screens */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <nav
            aria-label="Legal Links"
            className="flex flex-wrap gap-4 md:gap-6"
          >
            <Link href="#" className="hover:underline">
              Cookies Policy
            </Link>
            <Link href="#" className="hover:underline">
              Legal Terms
            </Link>
            <Link href="#" className="hover:underline">
              Privacy Policy
            </Link>
          </nav>
          {/* Ensured social links wrap correctly */}
          <div className="flex flex-col sm:flex-row items-center gap-2 md:gap-4">
            <span className="font-medium">Connect:</span>
            <nav
              aria-label="Social Media Links"
              className="flex flex-wrap gap-4 md:gap-6"
            >
              <Link href="#" className="hover:underline">
                Instagram
              </Link>
              <Link href="#" className="hover:underline">
                LinkedIn
              </Link>
              <Link href="#" className="hover:underline">
                Twitter
              </Link>
              <Link href="#" className="hover:underline">
                Facebook
              </Link>
              <Link href="#" className="hover:underline">
                YouTube
              </Link>
              <Link href="#" className="hover:underline">
                TikTok
              </Link>
              <Link href="#" className="hover:underline">
                Pinterest
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
