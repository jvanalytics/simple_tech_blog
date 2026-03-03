import Link from "next/link";
import { getAllArticles, getSpotlightArticles } from "@/lib/articles";

export default function Home() {
  const spotlightArticles = getSpotlightArticles();
  const allArticles = getAllArticles();

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-10 sm:px-10">
      <header className="mb-10 border-b border-black/10 pb-6 dark:border-white/20">
        <p className="text-sm uppercase tracking-[0.2em] text-foreground/70">
          Tech Gadgets Blog
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Gadget insights without the hype
        </h1>
        <p className="mt-4 max-w-2xl text-base text-foreground/80">
          Discover practical reviews, buying guides, and performance breakdowns
          across smartphones, laptops, wearables, and smart home devices.
        </p>
      </header>

      <section aria-labelledby="spotlight" className="mb-12">
        <h2 id="spotlight" className="mb-4 text-2xl font-semibold">
          Spotlight Articles
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {spotlightArticles.map((article) => (
            <article
              key={article.slug}
              className="rounded-xl border border-black/10 p-5 dark:border-white/20"
            >
              <p className="text-xs uppercase tracking-wide text-foreground/70">
                {article.category}
              </p>
              <h3 className="mt-2 text-xl font-semibold leading-tight">
                <Link href={`/articles/${article.slug}`} className="hover:underline">
                  {article.title}
                </Link>
              </h3>
              <p className="mt-3 text-sm text-foreground/80">{article.excerpt}</p>
              <p className="mt-4 text-xs text-foreground/70">
                {article.author} · {article.readTime}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="latest">
        <h2 id="latest" className="mb-4 text-2xl font-semibold">
          Latest Reads
        </h2>
        <div className="space-y-4">
          {allArticles.map((article) => (
            <article
              key={article.slug}
              className="rounded-xl border border-black/10 p-5 dark:border-white/20"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-foreground/70">
                <span>{article.category}</span>
                <span>•</span>
                <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
              </div>
              <h3 className="mt-2 text-xl font-semibold leading-tight">
                <Link href={`/articles/${article.slug}`} className="hover:underline">
                  {article.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm text-foreground/80">{article.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
