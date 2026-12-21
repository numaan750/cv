import Image from "next/image";
import Link from "next/link";
import { LuSmartphone } from "react-icons/lu";
import { FaApple } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { APP_STORE_URL } from "@/lib/links";

export default function AboutApp() {
  return (
    <section id="about" className="w-full py-[40px] sm:py-[56px] lg:py-[72px]">
      <div className="mycontainer flex flex-col items-center gap-[20px] sm:gap-[24px]">
        {/* Top Badge */}
        <div className="flex items-center gap-[10px] rounded-full border border-[#6B15C6] bg-white px-[18px] py-[8px] text-[#6B15C6] shadow-[0_0_40px_#6B15C659]">
          <LuSmartphone size={18} />
          <span className="text-[14px] font-semibold sm:text-[16px]">
            About App
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-center text-[26px] font-bold leading-[1.2] text-black sm:text-[38px] lg:text-[44px] xl:text-[48px]">
          About <span className="text-[#6B15C6]">Resume Templates</span> App
        </h2>

        {/* Paragraph */}
        <p className="max-w-[640px] text-center text-[15px] leading-[1.6] text-black sm:text-[18px]">
          Create a professional resume, highlight your skills, and get ready for
          your next career opportunity.
        </p>

        {/* Card */}
        <div className="grid w-full items-center overflow-hidden md:grid-cols-2">
          {/* Left Image */}
          <div className="flex items-end justify-center">
            <Image
              src="/home-images/About-Resume-Templates-App.png"
              alt="Resume Templates app preview"
              width={640}
              height={560}
              className="h-auto w-full object-contain lg:w-[90%]"
            />
          </div>

          {/* Right Content */}
          <div className="flex flex-col items-start gap-[12px] p-[20px] sm:gap-[16px] sm:p-[28px] lg:p-[40px]">
            <h3 className="text-[22px] font-bold leading-[1.2] text-black sm:text-[28px] lg:text-[34px]">
              Build a Job-Ready Resume in Minutes
            </h3>

            <p className="text-[14px] leading-[1.6] text-black sm:text-[16px]">
              Our app helps you create a professional, ATS-friendly resume with
              ready-to-use templates, easy customization, and a simple,
              step-by-step process—so you can apply for jobs with confidence.
            </p>

            <h4 className="text-[18px] font-semibold text-black sm:text-[20px]">
              Choose Your Platform
            </h4>

            <Link
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[48px] items-center gap-[10px] rounded-full border border-[#00000033] bg-gradient-to-b from-[#954CF2] to-[#5412C3] px-[24px] text-[15px] font-semibold text-white transition hover:opacity-90 sm:text-[16px]"
            >
              <FaApple size={21} aria-hidden="true" />
              <span>Get The App</span>
              <HiArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
