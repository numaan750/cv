"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaApple, FaArrowRight } from "react-icons/fa";
import BlogCard from "./BlogCard";
import { APP_STORE_URL } from "@/lib/links";

function addScrollableTableWrappers(html) {
  return html.replace(
    /<table\b[^>]*>[\s\S]*?<\/table>/gi,
    (table) => `<div class="blog-table-scroll">${table}</div>`,
  );
}

export default function BlogPost({ post, relatedPosts }) {
  const [activeHeading, setActiveHeading] = useState(
    post.sections[0]?.id ?? "",
  );
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const bodyHtml = addScrollableTableWrappers(post.bodyHtml);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [post.slug]);

  useEffect(() => {
    const headings = post.sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    if (!headings.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      () => {
        const passedHeadings = headings.filter(
          (heading) => heading.getBoundingClientRect().top <= 160,
        );
        const currentHeading = passedHeadings[passedHeadings.length - 1];
        setActiveHeading(currentHeading?.id ?? headings[0].id);
      },
      { rootMargin: "-100px 0px -70% 0px", threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [post.sections]);

  function scrollToHeading(event, sectionId) {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <main className="min-w-0 w-full flex-1 overflow-x-clip pb-16 pt-10 sm:pt-14">
      <div className="mycontainer min-w-0">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 break-words text-sm text-[#625B6E]"
        >
          <Link href="/" className="hover:text-[#6B15C6]">
            Home
          </Link>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <Link href="/blog" className="hover:text-[#6B15C6]">
            Blog
          </Link>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <span className="text-[#17152B]">{post.title}</span>
        </nav>

        <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
          <article className="min-w-0">
            <header>
              <p className="text-xs font-bold tracking-[0.16em] text-[#6B15C6]">
                {post.category}
              </p>
              <p className="mt-3 text-xs uppercase tracking-wider text-[#625B6E]">
                {post.date && (
                  <>
                    Published{" "}
                    <time dateTime={post.dateTime || undefined}>{post.date}</time>
                    <span className="px-2" aria-hidden="true">
                      &middot;
                    </span>
                  </>
                )}
                {post.readTime}
              </p>
              <h1 className="mt-3 break-words text-3xl font-extrabold leading-tight text-[#17152B] sm:text-4xl">
                {post.title}
              </h1>
              {post.excerpt && (
                <p className="mt-4 text-base leading-relaxed text-[#494452] sm:text-lg">
                  {post.excerpt}
                </p>
              )}
              {post.image && (
                <div className="mt-6">
                  <Image
                    src={post.image}
                    alt={post.imageAlt || post.title}
                    width={post.imageWidth || 1200}
                    height={post.imageHeight || 675}
                    unoptimized
                    priority
                    sizes="(max-width: 1024px) 90vw, 65vw"
                    className="block h-auto w-full rounded-2xl object-contain"
                  />
                </div>
              )}
              <section className="mt-6 rounded-2xl border border-[#6B15C6]/15 bg-white p-5 shadow-sm sm:p-7">
                <h2 className="text-base font-extrabold uppercase tracking-[0.12em] text-[#17152B] sm:text-lg">
                  Recommended next
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#494452] sm:text-base">
                  Build an ATS-friendly resume from your phone with ready-to-use
                  templates and simple step-by-step tools.
                </p>
                <div className="mt-5 flex flex-col gap-3 min-[420px]:flex-row">
                  <Link
                    href={APP_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6B15C6] to-[#5412C3] px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B15C6] sm:text-base"
                  >
                    <FaApple size={20} aria-hidden="true" />
                    App Store
                  </Link>
                  <Link
                    href="/blog"
                    className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#6B15C6]/25 bg-white px-5 py-3 text-sm font-bold text-[#5412C3] transition-colors hover:bg-[#F3EDFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B15C6] sm:text-base"
                  >
                    All blogs
                  </Link>
                </div>
              </section>
            </header>

            {post.bodyHtml ? (
              <div
                className="blog-content mt-8 min-w-0"
                dangerouslySetInnerHTML={{ __html: bodyHtml }}
              />
            ) : (
              <p className="mt-8 rounded-xl border border-[#6B15C6]/15 bg-white p-5 text-[#494452]">
                The full article is not available right now.
              </p>
            )}

            {post.faqs.length > 0 && (
              <section
                aria-label="Frequently asked questions"
                className="mt-12 border-t border-[#6B15C6]/15 pt-8"
              >
                <h2 className="text-2xl font-extrabold text-[#17152B] sm:text-3xl">
                  Frequently asked questions
                </h2>
                <div className="mt-5 space-y-3">
                  {post.faqs.map((faq, index) => (
                    <div
                      key={`${faq.question}-${index}`}
                      className="rounded-xl border border-[#6B15C6]/15 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(index)}
                        aria-expanded={openFaqIndex === index}
                        aria-controls={`blog-faq-answer-${post.slug}-${index}`}
                        className="flex w-full items-start justify-between gap-4 p-4 text-left font-semibold text-[#17152B] sm:p-5"
                      >
                        <span className="min-w-0 flex-1 break-words">
                          {faq.question}
                        </span>
                        <span aria-hidden="true" className="text-[#6B15C6]">
                          {openFaqIndex === index ? "−" : "+"}
                        </span>
                      </button>
                      <div
                        id={`blog-faq-answer-${post.slug}-${index}`}
                        aria-hidden={openFaqIndex !== index}
                        className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${
                          openFaqIndex === index
                            ? "grid-rows-[1fr]"
                            : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="break-words px-4 pb-4 text-sm leading-relaxed text-[#494452] sm:px-5 sm:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </article>

          <aside className="min-w-0 space-y-5 lg:sticky lg:top-28">
            <nav
              aria-label="On this post"
              className="rounded-2xl border border-[#6B15C6]/15 bg-white p-5 shadow-sm"
            >
              <h2 className="text-base font-bold text-[#17152B]">
                On this post
              </h2>
              {post.sections.length ? (
                <ol className="mt-4 space-y-1.5">
                  {post.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(event) => scrollToHeading(event, section.id)}
                        aria-current={
                          activeHeading === section.id ? "location" : undefined
                        }
                        className={`block rounded-lg px-3 py-2 text-sm leading-snug transition-colors ${
                          activeHeading === section.id
                            ? "bg-[#F3EDFF] font-semibold text-[#5412C3]"
                            : "text-[#494452] hover:bg-[#F9F6FF] hover:text-[#6B15C6]"
                        }`}
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-3 text-sm text-[#625B6E]">
                  This article has no section headings.
                </p>
              )}
            </nav>

            <section className="rounded-2xl border border-[#6B15C6]/15 bg-white p-5 shadow-sm">
              <h2 className="text-base font-bold text-[#17152B]">
                Related articles
              </h2>
              {relatedPosts.length ? (
                <ul className="mt-3 divide-y divide-[#EEE8F5]">
                  {relatedPosts.map((relatedPost) => (
                    <li
                      key={relatedPost.slug}
                      className="py-3 first:pt-0 last:pb-0"
                    >
                      <Link
                        href={`/blog/${encodeURIComponent(relatedPost.slug)}`}
                        scroll={false}
                        className="break-words text-sm font-medium leading-snug text-[#494452] hover:text-[#6B15C6]"
                      >
                        {relatedPost.title}
                      </Link>
                      <p className="mt-1 text-xs text-[#625B6E]">
                        {relatedPost.readTime}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-[#494452]">
                  More articles are on the way.
                </p>
              )}
            </section>
          </aside>
        </div>

        <section className="mt-12 border-t border-[#6B15C6]/15 pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#6B15C6]">
                KEEP READING
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#17152B]">
                More articles
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#6B15C6] hover:text-[#5412C3]"
            >
              All articles
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
          {relatedPosts.length ? (
            <div className="mt-6 grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {relatedPosts.map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          ) : (
            <p className="mt-5 rounded-2xl border border-[#6B15C6]/15 bg-white p-6 text-center text-[#494452]">
              More articles are coming soon.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
