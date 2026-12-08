import { FaNewspaper } from "react-icons/fa";
import type { PortfolioData } from "@/types/portfolio";

export default function BlogSection({ posts }: { posts: PortfolioData["blogPosts"] }) {
  return (
    <section className="w-full max-w-4xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Articles &amp; Insights</h2>
      {posts.length === 0 ? (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-card p-10 text-center">
          <FaNewspaper className="h-8 w-8 text-muted" aria-hidden="true" />
          <p className="max-w-md text-sm text-muted">
            Technical articles, QA notes, development learnings and project insights will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {posts.map((post) => (
            <article key={post.id} className="rounded-xl border border-border bg-card p-5 shadow-sm shadow-black/10">
              <h3 className="text-base font-semibold text-foreground">{post.title}</h3>
              {post.excerpt ? <p className="mt-2 text-sm text-muted">{post.excerpt}</p> : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
