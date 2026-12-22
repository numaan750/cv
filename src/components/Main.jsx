import Hero from "./Hero";
import ResumeBuilderDefinition from "./ResumeBuilderDefinition";
import ResumeBuilderBenefits from "./ResumeBuilderBenefits";
import StepCard from "./StepCard";
import AboutApp from "./AboutApp";
import {
  LazyContact,
  LazyFaqs,
  LazyTemplates,
  LazyTestimonials,
} from "./LazyHomeSections";

export default function Main({ locale = "us" }) {
  return (
    <div>
      <Hero locale={locale} />
      <ResumeBuilderDefinition locale={locale} />
      <LazyTemplates locale={locale} />
      <StepCard locale={locale} />
      <ResumeBuilderBenefits locale={locale} />
      <AboutApp locale={locale} />
      <LazyTestimonials locale={locale} />
      <LazyFaqs locale={locale} />
      <LazyContact locale={locale} />
    </div>
  );
}
