"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaApple } from "react-icons/fa";
import { APP_STORE_URL } from "@/lib/links";
import { scrollToSection } from "@/lib/scrollToSection";
import { FaHeart } from "react-icons/fa6";

const navLinks = [
  { label: "Home", section: "home" },
  { label: "Blog", href: "/blog" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Contact Us", section: "contact" },
];

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  const handleHomeClick = (event) => {
    event.preventDefault();
    scrollToSection("home", pathname, router);
  };

  const handleBlogClick = (event) => {
    if (pathname !== "/blog") {
      return;
    }

    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full">
      {/* Download App */}
      <div className="bg-gradient-to-b from from-50% to-[#6F24E833] to-50%">
        <div className="mycontainer">
          <div className="mx-auto max-w-full rounded-[40px] bg-gradient-to-b from-[#954CF2] to-[#5412C3] px-5 py-10 text-center text-white sm:rounded-[60px] sm:px-10 sm:py-12 lg:rounded-[100px]">
            <h2 className="text-2xl font-bold sm:text-4xl lg:text-5xl">
              Download Resume Builder App
            </h2>

            <p className="mx-auto mt-5 max-w-6xl text-sm leading-relaxed sm:mt-5 sm:text-lg lg:text-2xl">
              Build your resumes with AI-powered professional design ideas. Explore styles, visualize changes, and design beautifully anywhere, anytime.
            </p>
            <div className="mt-5 flex items-center justify-center sm:mt-5">
              <Link
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Resume Builder App"
                className="flex h-9 items-center gap-2 rounded-full bg-white px-3 text-[12px] lg:text-[16px] font-semibold text-black transition hover:bg-[#F1E9FF] sm:px-4"
              >
                <FaApple size={17} aria-hidden="true" className="mb-0.5" />
                <span>Download App</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#6F24E833] pb-10 pt-12 sm:pt-16">
        <div className="mycontainer mx-auto flex flex-col items-center px-4 text-center">
          <Link
            href="/"
            onClick={handleHomeClick}
            aria-label="Resume Builder home"
            className="mt-3 flex flex-col items-center"
          >
            <Image
              src="/Resume-Builder-logo.png"
              alt="Resume Builder"
              width={70}
              height={70}
              className="h-16 w-16 rounded-[12px] border border-white sm:h-[70px] sm:w-[70px]"
            />
            <h3 className="mt-3 text-3xl font-bold text-[#5412C3] sm:text-4xl">
              Resume Builder
            </h3>
          </Link>

          <nav className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:mt-8 sm:gap-x-10">
            {navLinks.map((link) =>
              link.section ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={() =>
                    scrollToSection(link.section, pathname, router)
                  }
                  className="text-base font-semibold text-neutral-900 transition-colors duration-300 hover:text-purple-700 sm:text-lg"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={
                    link.href === "/blog" ? handleBlogClick : undefined
                  }
                  className="text-base font-semibold text-neutral-900 transition-colors duration-300 hover:text-purple-700 sm:text-lg"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <p className="mt-10 max-w-sm text-sm leading-snug text-[#444444] sm:mt-8 sm:max-w-md sm:text-base">
            © 2026 Resume Builder. Built with{" "}
            <FaHeart className="inline-block align-text-bottom text-red-500" />{" "}
            by Devsrank Pvt. Ltd. All rights reserved
          </p>

        </div>
      </div>
    </footer>
  );
}
