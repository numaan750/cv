"use client";

import { useState } from "react";
import { FiChevronDown, FiChevronUp, FiHelpCircle } from "react-icons/fi";

const faqs = [
  {
    question: "What is the Resume Builder app?",
    answer:
      "It’s a tool that helps you create professional resumes quickly using ready-made templates, customizable sections, and smart content suggestions.",
  },
  {
    question: "How does the app work?",
    answer:
      "Choose a template, fill in your details, customize the sections, and download your resume in a few simple steps.",
  },
  {
    question: "Does the app offer templates?",
    answer:
      "Yes, the app offers a variety of clean and professional templates that you can customize to match your style.",
  },
  {
    question: "Can this app help with job applications?",
    answer:
      "Yes, it helps you build a polished resume that you can confidently share with employers when applying for jobs.",
  },
  {
    question: "How do I save my resume?",
    answer:
      "Once your resume is ready, you can save it to your account or download it as a file anytime.",
  },
];

export default function Faqs() {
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
              FAQs
            </span>
          </div>

          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900">
            Frequently Asked <span className="text-[#6B15C6]">Questions</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base lg:text-lg text-black">
            Quick answers to your most common questions.
          </p>
        </div>

        {/* Accordion */}
        <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-3 sm:gap-4">
          {faqs.map((item, index) => {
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
