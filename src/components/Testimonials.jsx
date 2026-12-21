import { FaStar, FaUserCircle } from "react-icons/fa";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    name: "Alex M.",
    text: "Creating my resume was so easy. I found a professional template, added my details, and downloaded my CV in just a few minutes.",
  },
  {
    name: "Sophia",
    text: "I love how simple the customization is. I could organize my experience, highlight my skills, and create a resume that looks truly professional.",
  },
  {
    name: "Liam",
    text: "The templates look clean and professional. The whole process was smooth, and I finally have a resume I'm confident sharing with employers.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-16">
      <div className="mycontainer">
        {/* Heading */}
        <div className="text-center max-w-full mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900">
            <span className="text-[#6B15C6]">Trusted</span> by Job Seekers
            Worldwide
          </h2>
          <p className="mt-4 text-base sm:text-lg lg:text-xl text-black sm:max-w-[900px] mx-auto">
            See how job seekers use Resume Builder to create professional
            resumes, improve their CVs, and get ready for new career
            opportunities.
          </p>
        </div>

        {/* Cards */}
        <div className={`${styles.marquee} mt-12`}>
          <div className={styles.track}>
            {[0, 1].map((group) => (
              <div
                key={group}
                className={styles.group}
                aria-hidden={group === 1}
              >
                {testimonials.map((item) => (
                  <div
                    key={item.name}
                    className={`${styles.card} flex flex-col items-center`}
                  >
                    <div className="w-full rounded-tl-[40px] rounded-tr-[40px] rounded-bl-[40px] bg-[#A557F933] px-6 pt-8 pb-14 text-center">
                      <p className="text-sm leading-snug text-neutral-900 sm:text-base lg:text-lg">
                        &quot;{item.text}&quot;
                      </p>
                    </div>

                    <FaUserCircle className="-mt-10 rounded-full bg-white text-7xl text-neutral-400" />

                    <h3 className="mt-2 text-lg font-medium text-[#6B15C6] sm:text-xl">
                      {item.name}
                    </h3>

                    <div className="mt-1 flex gap-1 text-[#FFC300]">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}