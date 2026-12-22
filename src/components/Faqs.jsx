"use client";

import { useState } from "react";
import { FiChevronDown, FiChevronUp, FiHelpCircle } from "react-icons/fi";
import { getHomeContent } from "@/lib/homeLocales";

export default function Faqs({ locale = "us" }) {
  const content = getHomeContent(locale).faq;
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full py-12 md:py-16">
      <div className="mycontainer">
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-[10px] rounded-full border border-[#6B15C6] bg-white px-[18px] py-[8px] text-[#6B15C6] shadow-[0_0_40px_#6B15C659]">
            <FiHelpCircle className="text-base" />
            <span className="text-[14px] font-semibold sm:text-[16px]">
              {content.badge}
            </span>
          </div>

          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900">
            {content.headingBefore}{" "}
            <span className="text-[#6B15C6]">{content.headingHighlight}</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base lg:text-lg text-black">
            {content.intro}
          </p>
        </div>

        {/* Accordion */}
        <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-3 sm:gap-4">
          {content.items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={`rounded-2xl border bg-[#6B15C633] transition-colors duration-300 ${
                  isOpen ? "border-neutral-500" : "border-[#6B15C633]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left sm:px-8 sm:py-6 cursor-pointer"
                >
                  <span className="text-base sm:text-lg lg:text-xl font-semibold text-neutral-900">
                    {item.question}
                  </span>
                  {isOpen ? (
                    <FiChevronUp className="mt-1 shrink-0 text-lg text-purple-700" />
                  ) : (
                    <FiChevronDown className="mt-1 shrink-0 text-lg text-neutral-900" />
                  )}
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm sm:px-8 sm:pb-6 sm:text-base lg:text-lg leading-relaxed text-neutral-800">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
