"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaApple } from "react-icons/fa";
import { APP_STORE_URL } from "@/lib/links";
import { scrollToSection } from "@/lib/scrollToSection";
import { FaHeart } from "react-icons/fa6";
import {
  getHomeContent,
  getHomePathFromPathname,
  getLocaleFromPathname,
  isHomePath,
  localeConfig,
} from "@/lib/homeLocales";

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const locale = getLocaleFromPathname(pathname);
  const content = getHomeContent(locale);
  const homePath = getHomePathFromPathname(pathname);
  const navLinks = [
    { label: content.footer.home, section: "home" },
    { label: content.footer.blog, href: "/blog" },
    { label: content.footer.privacy, href: "/privacy-policy" },
    { label: content.footer.terms, href: "/terms-and-conditions" },
    { label: content.footer.contact, section: "contact" },
  ];

  const handleHomeClick = (event) => {
    if (!isHomePath(pathname)) {
      return;
    }

    event.preventDefault();
    scrollToSection("home", pathname, router);
  };

  return (
    <footer
      lang={localeConfig[locale].language}
      dir={locale === "sa" ? "rtl" : "ltr"}
      className="w-full"
    >
      {/* Download App */}
      <div className="bg-gradient-to-b from from-50% to-[#6F24E833] to-50%">
        <div className="mycontainer">
          <div className="mx-auto max-w-full rounded-[40px] bg-gradient-to-b from-[#954CF2] to-[#5412C3] px-5 py-10 text-center text-white sm:rounded-[60px] sm:px-10 sm:py-12 lg:rounded-[100px]">
            <h2 className="text-2xl font-bold sm:text-4xl lg:text-5xl">
              {content.footer.heading}
            </h2>

            <p className="mx-auto mt-5 max-w-6xl text-sm leading-relaxed sm:mt-5 sm:text-lg lg:text-2xl">
              {content.footer.intro}
            </p>
            <div className="mt-5 flex items-center justify-center sm:mt-5">
              <Link
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={content.nav.downloadLabel}
                className="flex h-9 items-center gap-2 rounded-full bg-white px-3 text-[12px] lg:text-[16px] font-semibold text-black transition hover:bg-[#F1E9FF] sm:px-4"
              >
                <FaApple size={17} aria-hidden="true" className="mb-0.5" />
                <span>{content.nav.download}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[#6F24E833] pb-10 pt-12 sm:pt-16">
        <div className="mycontainer mx-auto flex flex-col items-center px-4 text-center">
          <Link
            href={homePath}
            onClick={handleHomeClick}
            aria-label={`${content.nav.home} — Resume Builder`}
            className="mt-3 flex flex-col items-center"
          >
            <Image
              src="/Resume-Builder-logo.png"
              alt={content.nav.logoAlt}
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
                  className="text-base font-semibold text-neutral-900 transition-colors duration-300 hover:text-purple-700 sm:text-lg"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          <p className="mt-10 max-w-sm text-sm leading-snug text-[#444444] sm:mt-8 sm:max-w-md sm:text-base">
            {content.footer.copyright.replace("love", "")}{" "}
            <FaHeart className="inline-block align-text-bottom text-red-500" />
          </p>

        </div>
      </div>
    </footer>
  );
}
