import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import BlogPost from "@/components/blog/BlogPost";
import { getBlogPostPageData } from "@/lib/blogs";

export const instant = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const data = await getBlogPostPageData(slug);
    if (!data) {
      return { title: "Article not found | Resume Builder Blog" };
    }

    return {
      title: `${data.post.title} | Resume Builder Blog`,
      description: data.post.excerpt,
    };
  } catch (error) {
    console.error("Could not load Resume Builder blog metadata:", error);
    return {
      title: "Resume Builder Blog | CV Tips & Career Guides",
      description:
        "Explore practical CV writing advice, resume examples, and career guides.",
    };
  }
}

function BlogPostLoading() {
  return (
    <main
      aria-label="Loading article"
      aria-busy="true"
      className="min-h-[60vh] w-full flex-1 pb-16 pt-10 sm:pt-14"
    >
      <div className="mycontainer">
        <div className="mb-6 flex animate-pulse gap-2">
          <div className="h-4 w-10 rounded bg-[#DCC7FF]" />
          <div className="h-4 w-2 rounded bg-[#DCC7FF]" />
          <div className="h-4 w-12 rounded bg-[#DCC7FF]" />
          <div className="h-4 w-2 rounded bg-[#DCC7FF]" />
          <div className="h-4 w-40 rounded bg-[#DCC7FF]" />
        </div>
        <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
          <article className="min-w-0 animate-pulse">
            <div className="h-3 w-24 rounded bg-[#DCC7FF]" />
            <div className="mt-3 h-3 w-48 rounded bg-[#DCC7FF]" />
            <div className="mt-4 h-9 w-4/5 rounded bg-[#DCC7FF] sm:h-10" />
            <div className="mt-4 h-4 w-full rounded bg-[#DCC7FF]" />
            <div className="mt-2 h-4 w-3/4 rounded bg-[#DCC7FF]" />
            <div className="mt-6 aspect-[16/9] rounded-2xl bg-[#F3EDFF]" />
            <div className="mt-8 space-y-4">
              <div className="h-6 w-2/3 rounded bg-[#DCC7FF]" />
              <div className="h-4 w-full rounded bg-[#DCC7FF]" />
              <div className="h-4 w-full rounded bg-[#DCC7FF]" />
              <div className="h-4 w-5/6 rounded bg-[#DCC7FF]" />
              <div className="h-6 w-1/2 rounded bg-[#DCC7FF]" />
              <div className="h-4 w-full rounded bg-[#DCC7FF]" />
              <div className="h-4 w-4/5 rounded bg-[#DCC7FF]" />
            </div>
          </article>
          <aside className="space-y-5 lg:sticky lg:top-28">
            {[0, 1].map((item) => (
              <section
                key={item}
                className="animate-pulse rounded-2xl border border-[#6B15C6]/15 bg-white p-5"
              >
                <div className="h-5 w-32 rounded bg-[#DCC7FF]" />
                <div className="mt-4 space-y-3">
                  <div className="h-4 w-full rounded bg-[#DCC7FF]" />
                  <div className="h-4 w-4/5 rounded bg-[#DCC7FF]" />
                  <div className="h-4 w-11/12 rounded bg-[#DCC7FF]" />
                  <div className="h-4 w-2/3 rounded bg-[#DCC7FF]" />
                </div>
              </section>
            ))}
          </aside>
        </div>
        <section className="mt-12 border-t border-[#6B15C6]/15 pt-8">
          <div className="h-7 w-48 animate-pulse rounded bg-[#DCC7FF]" />
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={index}
                className="aspect-[3/2] animate-pulse rounded-2xl border border-[#6B15C6]/15 bg-white"
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function BlogUnavailable() {
  return (
    <main className="min-h-[60vh] w-full flex-1 pb-16 pt-10 sm:pt-14">
      <div className="mycontainer">
        <p
          role="alert"
          className="rounded-2xl border border-[#6B15C6]/15 bg-white p-6 text-center text-[#494452]"
        >
          This article is temporarily unavailable. Please try again later.
        </p>
      </div>
    </main>
  );
}

async function BlogPostContent({ params }) {
  await connection();
  const { slug } = await params;

  let data;
  try {
    data = await getBlogPostPageData(slug);
  } catch (error) {
    console.error("Could not load a Resume Builder blog article:", error);
    return <BlogUnavailable />;
  }

  if (!data) {
    notFound();
  }

  return (
    <BlogPost
      key={data.post.slug}
      post={data.post}
      relatedPosts={data.relatedPosts}
    />
  );
}

export default function BlogPostPage({ params }) {
  return (
    <Suspense fallback={<BlogPostLoading />}>
      <BlogPostContent params={params} />
    </Suspense>
  );
}
