import Image from "next/image";
import { LuLayers } from "react-icons/lu";
import { getHomeContent } from "@/lib/homeLocales";

function StepCard({ item, large = false }) {
  return (
    <div
      id={`how-it-works-step-${item.id}`}
      className={`flex overflow-hidden rounded-[22px] border border-[#6B15C6] bg-[#F7F4FF] sm:rounded-[24px] ${
        large ? "flex-col md:flex-row" : "flex-col sm:flex-row"
      }`}
    >
      {/* Content */}
      <div
        className={`flex flex-col items-start justify-center gap-[12px] p-[20px] sm:gap-[16px] sm:p-[28px] ${
          large ? "md:w-1/2 lg:p-[40px]" : "sm:w-[55%]"
        }`}
      >
        <span className="flex items-center gap-[6px] rounded-full bg-gradient-to-b from-[#954CF2] to-[#5412C3] px-[14px] py-[6px] text-[12px] font-semibold text-white sm:text-[14px]">
          {item.step}
        </span>

        <h3 className="text-[20px] font-bold leading-[1.2] text-black sm:text-[26px] lg:text-[32px]">
          {item.title}
        </h3>

        <p className="text-[14px] leading-[1.6] text-[#17152B] sm:text-[16px]">
          {item.text}
        </p>
      </div>

      {/* Image */}
      <div
        className={`flex ${
          large
            ? "items-center justify-end pl-[16px] py-[16px] md:w-1/2 xl:pl-0"
            : "items-center justify-center p-[16px] sm:w-[45%] sm:pl-0 sm:p-[16px]"
        }`}
      >
        <Image
          src={item.image}
          alt={item.alt}
          width={700}
          height={500}
          sizes={
            large
              ? "(max-width: 768px) 85vw, 45vw"
              : "(max-width: 640px) 85vw, (max-width: 1024px) 40vw, 22vw"
          }
          className={`h-auto w-full object-contain ${
            large ? "object-right" : "rounded-[12px] object-center"
          }`}
        />
      </div>
    </div>
  );
}

export default function HowItWorks({ locale = "us" }) {
  const content = getHomeContent(locale).howItWorks;

  return (
    <section id="how-it-works" className="w-full py-[40px] sm:py-[56px] lg:py-[72px]">
      <div className="mycontainer flex flex-col items-center gap-[20px] sm:gap-[24px]">
        {/* Top Badge */}
        <div className="flex items-center gap-[10px] rounded-full border border-[#6B15C6] bg-white px-[18px] py-[8px] text-[#6B15C6] shadow-[0_0_40px_#6B15C659]">
          <LuLayers size={18} />
          <span className="text-[14px] font-semibold sm:text-[16px]">
            {content.badge}
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-center text-[26px] font-bold leading-[1.2] text-[#17152B] sm:text-[38px] lg:text-[44px] xl:text-[48px] lg:max-w-[640px]">
          {content.headingBefore}{" "}
          <span className="text-[#6D28D9]">{content.headingHighlight}</span>
        </h2>

        {/* Paragraph */}
        <p className="max-w-[640px] text-center text-[15px] leading-[1.6] text-black sm:text-[18px]">
          {content.intro}
        </p>

        {/* Cards */}
        <div className="flex w-full flex-col gap-[16px] sm:gap-[20px]">
          <StepCard item={content.steps[0]} large />

          <div className="grid gap-[16px] sm:gap-[20px] lg:grid-cols-2 ">
            <StepCard item={content.steps[1]} />
            <StepCard item={content.steps[2]} />
          </div>
        </div>
      </div>
    </section>
  );
}
