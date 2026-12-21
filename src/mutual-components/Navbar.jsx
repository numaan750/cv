"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { FaApple } from "react-icons/fa";
import { APP_STORE_URL } from "@/lib/links";
import {
  clearPendingSection,
  getPendingSection,
  scrollToSection as scrollToPageSection,
} from "@/lib/scrollToSection";

const navLinks = [
  { name: "Home", section: "home" },
  { name: "Feature", section: "features" },
  { name: "Templates", section: "templates" },
  { name: "FAQ", section: "faq" },
  { name: "Blog", href: "/blog" },
  { name: "About Us", section: "about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const isProgrammaticScroll = useRef(false);
  const scrollEndHandler = useRef(null);
  const scrollTimer = useRef(null);

  const scrollToSection = useCallback(
    (sectionId) => {
      setMenuOpen(false);
      setIsHidden(false);

      const section = document.getElementById(sectionId);
      if (!section) {
        return scrollToPageSection(sectionId, pathname, router);
      }

      isProgrammaticScroll.current = true;

      if (scrollEndHandler.current) {
        window.removeEventListener("scrollend", scrollEndHandler.current);
      }
      if (scrollTimer.current) window.clearTimeout(scrollTimer.current);

      const finishScroll = () => {
        isProgrammaticScroll.current = false;
        window.removeEventListener("scrollend", finishScroll);
        scrollEndHandler.current = null;
        if (scrollTimer.current) window.clearTimeout(scrollTimer.current);
        scrollTimer.current = null;
      };

      scrollEndHandler.current = finishScroll;
      window.addEventListener("scrollend", finishScroll, { once: true });
      scrollTimer.current = window.setTimeout(finishScroll, 1500);

      return scrollToPageSection(sectionId, pathname, router);
    },
    [pathname, router],
  );

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - lastScrollY.current;

      if (currentScrollY <= 64) {
        setIsHidden(false);
      } else if (!isProgrammaticScroll.current && Math.abs(scrollDifference) > 4) {
        if (scrollDifference > 0) {
          setIsHidden(true);
          setMenuOpen(false);
        } else {
          setIsHidden(false);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollEndHandler.current) {
        window.removeEventListener("scrollend", scrollEndHandler.current);
      }
      if (scrollTimer.current) window.clearTimeout(scrollTimer.current);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const pendingSection = getPendingSection();
    if (!pendingSection) return;

    const frameId = window.requestAnimationFrame(() => {
      if (scrollToSection(pendingSection)) {
        clearPendingSection();
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname, scrollToSection]);

  const handleLogoClick = (event) => {
    event.preventDefault();
    scrollToSection("home");
  };

  const handleBlogClick = (event) => {
    if (pathname !== "/blog") {
      return;
    }

    event.preventDefault();
    setMenuOpen(false);
    setIsHidden(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      data-site-navbar
      className={`sticky top-0 z-50 w-full bg-gradient-to-r from-[#6720E8] to-[#8225ED] py-3 transition-transform duration-300 ease-in-out ${
        isHidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mycontainer relative flex h-10 items-center justify-between">
        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition hover:bg-white/15 lg:hidden"
        >
          {menuOpen ? <HiOutlineX size={30} /> : <HiOutlineMenu size={30} />}
        </button>

        {/* Logo */}
        <Link
          href="/"
          onClick={handleLogoClick}
          className="flex items-center gap-2 text-white max-sm:mr-auto max-sm:ml-1 sm:max-lg:absolute sm:max-lg:left-1/2 sm:max-lg:-translate-x-1/2"
        >
          <Image
            src="/Resume-Builder-logo.png"
            alt="Logo"
            width={32}
            height={32}
            priority
            className="h-10 w-10 object-contain sm:h-11 sm:w-11 rounded-[12px] border border-white"
          />

          <span className="whitespace-nowrap text-[14px] lg:text-[16px] font-semibold max-[360px]:hidden">
            Resume Builder
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 rounded-full bg-white px-2 py-1 lg:flex">
          {navLinks.map((link, index) => {
            const className = `rounded-full px-4 py-1 text-[14px] lg:text-[16px] font-medium transition-colors ${
              index === 0
                ? "bg-[#A557F933] text-[#6610C2] border border-[#00000033]"
                : "text-black hover:bg-[#A557F933]"
            }`;

            return link.section ? (
              <button
                key={link.name}
                type="button"
                onClick={() => scrollToSection(link.section)}
                className={className}
              >
                {link.name}
              </button>
            ) : (
              <Link
                key={link.name}
                href={link.href}
                onClick={link.href === "/blog" ? handleBlogClick : undefined}
                className={className}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Download App Button */}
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

        {/* Mobile / Tablet Dropdown */}
        {menuOpen && (
          <nav className="absolute left-0 right-0 top-full mt-[20px] rounded-2xl bg-white p-3 shadow-xl lg:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link, index) => (
                link.section ? (
                  <button
                    key={link.name}
                    type="button"
                    onClick={() => scrollToSection(link.section)}
                    className={`w-full rounded-xl px-4 py-3 text-left text-[14px] font-medium transition-colors ${
                      index === 0
                        ? "bg-[#F1E9FF] text-[#6820C8]"
                        : "text-gray-800 hover:bg-[#F9F6FF]"
                    }`}
                  >
                    {link.name}
                  </button>
                ) : (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={(event) => {
                      setMenuOpen(false);
                      if (link.href === "/blog") {
                        handleBlogClick(event);
                      }
                    }}
                    className={`block rounded-xl px-4 py-3 text-[14px] font-medium transition-colors ${
                    index === 0
                      ? "bg-[#F1E9FF] text-[#6820C8]"
                      : "text-gray-800 hover:bg-[#F9F6FF]"
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
