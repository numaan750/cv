import { getHomeContent } from "@/lib/homeLocales";

export default function ResumeBuilderDefinition({ locale = "us" }) {
  const content = getHomeContent(locale).definition;

  return (
    <section
      aria-labelledby="resume-builder-definition"
      className="w-full py-[40px] sm:py-[56px] lg:py-[72px]"
    >
      <div className="mycontainer">
        <div className="mx-auto max-w-full rounded-[28px] border border-[#6B15C6]/20 bg-white/80 px-6 py-8 text-center shadow-sm sm:px-10 sm:py-12 lg:px-16">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#6B15C6] sm:text-base">
            {content.eyebrow}
          </p>
          <h2
            id="resume-builder-definition"
            className="mt-3 text-[26px] font-bold leading-[1.2] text-[#17152B] sm:text-[38px] lg:text-[44px]"
          >
            {content.headingBefore}{" "}
            <span className="text-[#6B15C6]">{content.headingHighlight}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-full text-[15px] leading-[1.75] text-[#33313A] sm:text-[18px]">
            {content.body}
          </p>
        </div>
      </div>
    </section>
  );
}
