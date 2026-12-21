import { Suspense } from "react";
import { connection } from "next/server";
import BlogListingCards from "@/components/blog/BlogListingCards";
import { getBlogPostSummary, getBlogPosts } from "@/lib/blogs";

export const metadata = {
  title: "Resume Builder Blog | CV Tips & Career Guides",
  description:
    "Explore practical CV writing advice, resume examples, and career guides from Resume Builder.",
};

function BlogLoading() {
  return (
    <main
      aria-label="Loading blog articles"
      aria-busy="true"
      className="min-h-[60vh] w-full flex-1 pb-16 pt-10 sm:pt-14"
    >
      <div className="mycontainer">
        <header className="max-w-3xl animate-pulse">
          <div className="h-4 w-32 rounded bg-[#DCC7FF]" />
          <div className="mt-4 h-10 w-3/4 rounded bg-[#DCC7FF] sm:h-14" />
          <div className="mt-5 h-4 max-w-2xl rounded bg-[#DCC7FF]" />
          <div className="mt-2 h-4 w-2/3 max-w-2xl rounded bg-[#DCC7FF]" />
        </header>
        <section aria-label="Loading article cards" className="mt-10 sm:mt-14">
          <div className="mb-5 h-7 w-40 animate-pulse rounded bg-[#DCC7FF]" />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <article
                key={index}
                className="animate-pulse rounded-3xl border border-[#6B15C6]/15 bg-white p-4"
              >
                <div className="aspect-[16/9] rounded-2xl bg-[#F3EDFF]" />
                <div className="px-1 pb-1 pt-5">
                  <div className="h-3 w-32 rounded bg-[#DCC7FF]" />
                  <div className="mt-4 h-3 w-24 rounded bg-[#DCC7FF]" />
                  <div className="mt-3 h-6 w-full rounded bg-[#DCC7FF]" />
                  <div className="mt-2 h-6 w-4/5 rounded bg-[#DCC7FF]" />
                  <div className="mt-4 h-4 w-full rounded bg-[#DCC7FF]" />
                  <div className="mt-2 h-4 w-11/12 rounded bg-[#DCC7FF]" />
                  <div className="mt-5 h-4 w-28 rounded bg-[#DCC7FF]" />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function BlogMessage({ children, isError = false }) {
  return (
    <div
      className={`rounded-3xl border bg-white px-6 py-12 text-center shadow-sm sm:px-10 ${
        isError ? "border-red-200" : "border-[#6B15C6]/15"
      }`}
      role={isError ? "alert" : undefined}
    >
      <p className="text-xl font-bold text-[#17152B]">
        {isError ? "Articles are temporarily unavailable" : "More to explore"}
      </p>
      <p className="mx-auto mt-3 max-w-xl leading-7 text-[#494452]">
        {children}
      </p>
    </div>
  );
}

async function BlogListing() {
  await connection();

  let posts;
  try {
    posts = (await getBlogPosts()).map(getBlogPostSummary);
  } catch (error) {
    console.error("Could not load the Resume Builder blog:", error);
    return (
      <main className="min-h-[60vh] w-full flex-1 pb-16 pt-10 sm:pt-14">
        <div className="mycontainer">
          <BlogMessage isError>
            Please try again later. Articles are temporarily unavailable.
          </BlogMessage>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[60vh] w-full flex-1 pb-16 pt-10 sm:pt-14">
      <div className="mycontainer min-w-0">
        <header className="max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#6B15C6]">
            Resume Builder Blog
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-[#17152B] sm:text-5xl lg:text-6xl">
            Advice for your next opportunity
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#494452] sm:text-lg">
            Discover practical CV tips, career advice, and guidance to help you
            present your experience with confidence.
          </p>
        </header>

        <section aria-label="Latest articles" className="mt-10 sm:mt-14">
          <div className="mb-5 flex items-center justify-between border-b border-[#6B15C6]/15 pb-3">
            <h2 className="text-lg font-bold text-[#17152B]">
              Latest articles
            </h2>
            <span className="text-sm text-[#625B6E]">
              {posts.length} {posts.length === 1 ? "article" : "articles"}
            </span>
          </div>
          {posts.length ? (
            <BlogListingCards posts={posts} />
          ) : (
            <BlogMessage>
              New articles are coming soon. Please check back for CV advice and
              career guides.
            </BlogMessage>
          )}
        </section>
      </div>
    </main>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogLoading />}>
      <BlogListing />
    </Suspense>
  );
}
