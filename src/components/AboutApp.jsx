import Image from "next/image";
import Link from "next/link";
import { LuSmartphone } from "react-icons/lu";
import { FaApple } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { APP_STORE_URL } from "@/lib/links";
import { getHomeContent } from "@/lib/homeLocales";

export default function AboutApp({ locale = "us" }) {
  const content = getHomeContent(locale).about;

  return (
    <section id="about" className="w-full py-[40px] sm:py-[56px] lg:py-[72px]">
      <div className="mycontainer flex flex-col items-center gap-[20px] sm:gap-[24px]">
        {/* Top Badge */}
        <div className="flex items-center gap-[10px] rounded-full border border-[#6B15C6] bg-white px-[18px] py-[8px] text-[#6B15C6] shadow-[0_0_40px_#6B15C659]">
          <LuSmartphone size={18} />
          <span className="text-[14px] font-semibold sm:text-[16px]">
            {content.badge}
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-center text-[26px] font-bold leading-[1.2] text-black sm:text-[38px] lg:text-[44px] xl:text-[48px]">
          {content.headingBefore}{" "}
          <span className="text-[#6B15C6]">{content.headingHighlight}</span>
        </h2>

        {/* Paragraph */}
        <p className="max-w-[640px] text-center text-[15px] leading-[1.6] text-black sm:text-[18px]">
          {content.intro}
        </p>

        {/* Card */}
        <div className="grid w-full items-center overflow-hidden md:grid-cols-2">
          {/* Left Image */}
          <div className="flex items-end justify-center">
            <Image
              src="/home-images/About-Resume-Templates-App.png"
              alt={content.imageAlt}
              width={640}
              height={560}
              sizes="(max-width: 768px) 90vw, 45vw"
              className="h-auto w-full object-contain lg:w-[90%]"
            />
          </div>

          {/* Right Content */}
          <div className="flex flex-col items-start gap-[12px] p-[20px] sm:gap-[16px] sm:p-[28px] lg:p-[40px]">
            <h3 className="text-[22px] font-bold leading-[1.2] text-black sm:text-[28px] lg:text-[34px]">
              {content.cardHeading}
            </h3>

            <p className="text-[14px] leading-[1.6] text-black sm:text-[16px]">
              {content.body}
            </p>

            <h4 className="text-[18px] font-semibold text-black sm:text-[20px]">
              {content.platform}
            </h4>

            <Link
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[48px] items-center gap-[10px] rounded-full border border-[#00000033] bg-gradient-to-b from-[#954CF2] to-[#5412C3] px-[24px] text-[15px] font-semibold text-white transition hover:opacity-90 sm:text-[16px]"
            >
              <FaApple size={21} aria-hidden="true" />
              <span>{content.cta}</span>
              <HiArrowRight size={20} aria-hidden="true" />
            </Link>
            <p className="text-sm text-[#494452]">
              {content.availability}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
