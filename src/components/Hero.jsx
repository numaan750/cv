import Image from "next/image";
import Link from "next/link";
import { HiArrowRight, HiOutlineDocumentText } from "react-icons/hi";
import { LuCloudUpload } from "react-icons/lu";
import { FaStar } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";
import { APP_STORE_URL } from "@/lib/links";

const avatars = [
  { id: 1, color: "text-[#6720E8]" },
  { id: 2, color: "text-[#8225ED]" },
  { id: 3, color: "text-[#14104A]" },
];

const stats = [
  { icon: HiOutlineDocumentText, text: "1M+ Resumes Created" },
  { icon: FaStar, text: "4.8/5 User Rating" },
  { icon: MdVerified, text: "ATS Friendly" },
];

export default function Hero() {
  return (
    <section id="home" className="flex min-h-[calc(100svh-56px)] w-full items-center py-[32px] sm:py-[48px] lg:py-[64px]">
      <div className="mycontainer grid items-center gap-[40px] lg:grid-cols-2 lg:gap-[45px]">
        <div className="flex flex-col items-start gap-[20px] sm:gap-[24px]">
          <div className="flex items-center">
            <div className="relative z-10 flex">
              {avatars.map((avatar, index) => (
                <span
                  key={avatar.id}
                  className={`flex h-[36px] w-[36px] items-center justify-center rounded-full border-2 border-white bg-white sm:h-[45px] sm:w-[45px] ${
                    index !== 0 ? "-ml-[10px]" : ""
                  }`}
                >
                  <FaUserCircle
                    className={`h-full w-full rounded-full ${avatar.color}`}
                    aria-hidden="true"
                  />
                </span>
              ))}
            </div>

            <p className="-ml-[16px] rounded-full border border-[#D9D9D9] bg-[#A557F933] py-[8px] pl-[24px] pr-[14px] text-[14px] font-medium text-black sm:text-[16px]">
              Trusted by <span className="text-[#6B15C6]">1M+</span> job seekers
            </p>
          </div>
          <div className="flex flex-col gap-[6px]">
            <h1 className="text-[34px] font-bold leading-[1.15] text-black sm:text-[46px] lg:text-[46px] xl:text-[60px]">
              <span className="block">Build a Job-Winning</span>
              <span className="block">
                <span className="text-[#6B15C6]">Resume</span> in Minutes
              </span>
            </h1>
            <Image
              src="/home-images/heading-underline.png"
              alt="heading-underline"
              width={300}
              height={12}
              className="h-auto w-[60%] object-contain"
            />
          </div>
          <p className="max-w-[650px] text-[16px] leading-[1.6] text-black sm:text-[20px]">
            Create a professional, ATS-friendly resume, choose from modern
            templates, and stand out to recruiters.
          </p>

          <div className="flex flex-wrap gap-[12px] lg:max-xl:flex-nowrap lg:max-xl:gap-[8px]">
            <Link
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[48px] items-center gap-[10px] rounded-full border border-[#00000033] bg-gradient-to-b from-[#954CF2] to-[#5412C3] px-[24px] text-[15px] font-semibold text-white transition hover:opacity-90 sm:text-[16px] lg:max-xl:gap-[6px] lg:max-xl:px-[16px] lg:max-xl:text-[14px]"
            >
              <HiOutlineDocumentText size={21} />
              <span>Create My CV</span>
              <HiArrowRight size={20} />
            </Link>

            <Link
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[48px] items-center gap-[10px] rounded-full border border-[#CDB8F0] bg-[#F3EDFF] px-[24px] text-[15px] font-semibold text-[#6720E8] transition hover:bg-[#EBDDFF] sm:text-[16px] lg:max-xl:gap-[6px] lg:max-xl:px-[16px] lg:max-xl:text-[14px]"
            >
              <LuCloudUpload size={22} />
              <span>Upload My CV</span>
              <HiArrowRight size={20} />
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-[30px] gap-y-[12px]">
            {stats.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-[6px]">
                <span className=" text-[#6D28D9]">
                  <Icon size={16} />
                </span>
                <span className="text-[13px] font-semibold text-[#17152B] sm:text-[14px]">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center">
          <Image
            src="/home-images/Build-a-Job-Winning-Resume-in-Minutes.png"
            alt="Resume builder preview"
            width={700}
            height={560}
            priority
            className="h-auto w-full max-w-[560px] object-contain lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
