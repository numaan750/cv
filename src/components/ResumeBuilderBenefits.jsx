import { getHomeContent } from "@/lib/homeLocales";

export default function ResumeBuilderBenefits({ locale = "us" }) {
  const content = getHomeContent(locale).benefits;

  return (
    <section
      id="features"
      aria-labelledby="resume-builder-benefits"
      className="w-full py-[40px] sm:py-[56px] lg:py-[72px]"
    >
      <div className="mycontainer flex flex-col items-center">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#6B15C6] sm:text-base">
          {content.eyebrow}
        </p>
        <h2
          id="resume-builder-benefits"
          className="mt-3 max-w-4xl text-center text-[26px] font-bold leading-[1.2] text-[#17152B] sm:text-[38px] lg:text-[44px] xl:text-[48px]"
        >
          {content.headingBefore}{" "}
          <span className="text-[#6B15C6]">{content.headingHighlight}</span>
        </h2>
        <p className="mt-5 max-w-3xl text-center text-[15px] leading-[1.7] text-[#33313A] sm:text-[18px]">
          {content.intro}
        </p>

        <div className="mt-8 grid w-full gap-4 sm:grid-cols-2 lg:mt-10 lg:gap-6">
          {content.items.map((benefit, index) => (
            <article
              key={benefit.title}
              className="rounded-[22px] border border-[#6B15C6]/20 bg-[#F7F4FF] p-6 sm:p-8"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6B15C6] text-sm font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-bold text-[#17152B] sm:text-2xl">
                {benefit.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#494452] sm:text-base">
                {benefit.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
