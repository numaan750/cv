import Image from "next/image";
import { LuLayers } from "react-icons/lu";
import { LuLayoutTemplate, LuDownload } from "react-icons/lu";

const steps = [
  {
    id: 1,
    step: "Step 1",

    title: "Add Your Details",
    text: "Fill in your personal info, work experience, education and skills. Our smart form guides you through every section.",
    image: "/home-images/AddyourDetails.png",
    alt: "Add your details step preview",
  },
  {
    id: 2,
    step: "Step 2",

    title: "Choose Your Template",
    text: "Pick from modern, ATS-friendly templates and switch between them anytime.",
    image: "/home-images/ChooseYourTemplate.png",
    alt: "Choose your template step preview",
  },
  {
    id: 3,
    step: "Step 3",

    title: "Download & Share",
    text: "Download your resume as a PDF or share it with recruiters in one click.",
    image: "/home-images/DownloadShare.png",
    alt: "Download and share step preview",
  },
];

function StepCard({ item, large = false }) {
  const Icon = item.icon;

  return (
    <div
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
          className={`h-auto w-full object-contain ${
            large ? "object-right" : "rounded-[12px] object-center"
          }`}
        />
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section id="features" className="w-full py-[40px] sm:py-[56px] lg:py-[72px]">
      <div className="mycontainer flex flex-col items-center gap-[20px] sm:gap-[24px]">
        {/* Top Badge */}
        <div className="flex items-center gap-[10px] rounded-full border border-[#6B15C6] bg-white px-[18px] py-[8px] text-[#6B15C6] shadow-[0_0_40px_#6B15C659]">
          <LuLayers size={18} />
          <span className="text-[14px] font-semibold sm:text-[16px]">
            How It Works
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-center text-[26px] font-bold leading-[1.2] text-[#17152B] sm:text-[38px] lg:text-[44px] xl:text-[48px] lg:max-w-[640px]">
          Build Your Professional Resume in{" "}
          <span className="text-[#6D28D9]">3 Simple Steps</span>
        </h2>

        {/* Paragraph */}
        <p className="max-w-[640px] text-center text-[15px] leading-[1.6] text-black sm:text-[18px]">
          Create a polished resume with a professional template and download it,
          ready for your next opportunity.
        </p>

        {/* Cards */}
        <div className="flex w-full flex-col gap-[16px] sm:gap-[20px]">
          <StepCard item={steps[0]} large />

          <div className="grid gap-[16px] sm:gap-[20px] lg:grid-cols-2 ">
            <StepCard item={steps[1]} />
            <StepCard item={steps[2]} />
          </div>
        </div>
      </div>
    </section>
  );
}
