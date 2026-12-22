"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight, HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { LuLayers } from "react-icons/lu";
import { APP_STORE_URL } from "@/lib/links";
import { getHomeContent } from "@/lib/homeLocales";

const templates = [
  {
    id: 1,
    src: "/home-images/Pick-From-Professional-Resume-Templates.png",
  },
  {
    id: 2,
    src: "/home-images/Pick-From-Professional-Resume-Templates-1.png",
  },
  {
    id: 3,
    src: "/home-images/Pick-From-Professional-Resume-Template.png",
  },
  {
    id: 4,
    src: "/home-images/Pick-From-Professional-Resume-Templates-3.png",
  },
  {
    id: 5,
    src: "/home-images/Pick-From-Professional-Resume-Templates-4.png",
  },
];

const slotStyles = {
  "-2": "hidden w-[17%] sm:block",
  "-1": "hidden sm:block sm:w-[19%]",
  0: "w-[82%] sm:w-[25%] sm:max-[1200px]:w-[28%]",
  1: "hidden sm:block sm:w-[19%]",
  2: "hidden w-[17%] sm:block",
};

export default function Templates({ locale = "us" }) {
  const content = getHomeContent(locale).templates;
  const [active, setActive] = useState(2);
  const total = templates.length;

  const goNext = () => setActive((prev) => (prev + 1) % total);
  const goPrev = () => setActive((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, [total]);

  const visible = [-2, -1, 0, 1, 2].map((offset) => ({
    offset,
    item: {
      ...templates[(active + offset + total) % total],
      alt: content.imageAlts[(active + offset + total) % total],
    },
  }));

  return (
    <section id="templates" className="w-full py-[40px] sm:py-[56px] lg:py-[72px]">
      <div className="mycontainer flex flex-col items-center gap-[20px] sm:gap-[24px]">
        <div className="flex flex-col items-center gap-[12px] sm:gap-[16px]">
          <div className="flex items-center gap-[10px] rounded-full border border-[#6B15C6] bg-white px-[18px] py-[8px] text-[#6B15C6] shadow-[0_0_40px_#6B15C659]">
            <LuLayers size={18} />
            <span className="text-[14px] font-semibold sm:text-[16px]">
              {content.badge}
            </span>
          </div>
          <h2 className="text-center text-[26px] font-bold leading-[1.2] text-black sm:text-[38px] lg:text-[44px] xl:text-[48px]">
            {content.headingBefore}{" "}
            <span className="text-[#6B15C6]">{content.headingHighlight}</span>
          </h2>
          <p className="max-w-[640px] text-center text-[15px] leading-[1.6] text-black sm:text-[18px]">
            {content.intro}
          </p>
        </div>
        <div className="relative aspect-[0.8/1] w-full max-w-full sm:aspect-[2.6/1]">
          <span className="pointer-events-none absolute left-1/2 top-1/2 h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A557F9]/30 blur-[90px]" />

          <div className="relative flex h-full items-center justify-center gap-[8px] sm:max-[1200px]:gap-[4px]">
            {visible.map(({ offset, item }) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setActive(templates.findIndex((template) => template.id === item.id))
                }
                aria-label={`${content.show} ${item.alt}`}
                className={`shrink-0 transition-all duration-300 ${slotStyles[offset]}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={500}
                  height={720}
                  sizes="(max-width: 640px) 74vw, 25vw"
                  className={`h-auto w-full rounded-[12px] object-contain sm:rounded-[16px] ${
                    offset === 0
                      ? "border-[3px] border-[#6B15C6] shadow-[0_0_40px_#6B15C659]"
                      : ""
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-[14px] sm:gap-[18px]">
          <button
            type="button"
            onClick={goPrev}
            aria-label={content.previous}
            className="flex h-[36px] w-[36px] items-center cursor-pointer justify-center rounded-full border border-[#00000033] bg-white text-[#6B15C6] transition hover:bg-[#F3EDFF]"
          >
            <HiChevronLeft size={20} />
          </button>

          <div className="flex items-center gap-[8px] sm:gap-[10px]">
            {templates.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`${content.goTo} ${index + 1}`}
                className={`h-[10px] w-[10px] rounded-full transition-colors sm:h-[12px] sm:w-[12px] ${
                  index === active ? "bg-[#6B15C6]" : "bg-[#6B15C633]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label={content.next}
            className="flex h-[36px] w-[36px] items-center cursor-pointer justify-center rounded-full border border-[#00000033] bg-white text-[#6B15C6] transition hover:bg-[#F3EDFF]"
          >
            <HiChevronRight size={20} />
          </button>
        </div>
        <Link
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[48px] items-center gap-[10px] rounded-full border border-[#00000033] bg-gradient-to-b from-[#954CF2] to-[#5412C3] px-[24px] text-[15px] font-semibold text-white transition hover:opacity-90 sm:h-[52px] sm:text-[16px]"
        >
          <span>{content.cta}</span>
          <HiArrowRight size={20} />
        </Link>
      </div>
    </section>
  );
}
