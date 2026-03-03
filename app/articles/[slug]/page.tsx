import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleBySlug, getAllArticles } from "@/lib/articles";

type ArticlePageProps = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({
    params,
}: ArticlePageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = getArticleBySlug(slug);

    if (!article) {
        return {
            title: "Article not found",
        };
    }

    return {
        title: `${article.title} | Tech Gadgets Blog`,
        description: article.excerpt,
    };
}

export function generateStaticParams() {
    return getAllArticles().map((article) => ({ slug: article.slug }));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
    const { slug } = await params;
    const article = getArticleBySlug(slug);

    if (!article) {
        notFound();
    }

    return (
        <main className="mx-auto min-h-screen w-full max-w-3xl px-6 py-10 sm:px-10">
            <Link href="/" className="text-sm text-foreground/80 hover:underline">
                ← Back to homepage
            </Link>

            <article className="mt-6">
                <p className="text-xs uppercase tracking-wide text-foreground/70">
                    {article.category}
                </p>
                <h1 className="mt-2 text-4xl font-bold tracking-tight">{article.title}</h1>
                <p className="mt-4 text-sm text-foreground/70">
                    {article.author} · {new Date(article.publishedAt).toLocaleDateString()} ·{" "}
                    {article.readTime}
                </p>
                <p className="mt-6 text-lg text-foreground/85">{article.excerpt}</p>

                <div className="mt-8 space-y-4 leading-8 text-foreground/90">
                    {article.content.split("\n\n").map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
            </article>
        </main>
    );
}
