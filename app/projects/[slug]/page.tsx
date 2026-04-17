import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects, uiText } from "@/lib/data";

type Props = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === params.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="min-h-screen bg-[#f5f4f6] px-6 py-10 text-black">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold ring-1 ring-black/8"
          >
            <ArrowLeft className="h-4 w-4" />
            {uiText.toTop.zh}
          </Link>

          <span className="text-sm text-black/50">{project.year}</span>
        </div>

        <section className="rounded-[2rem] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.05)] ring-1 ring-black/5 md:p-12">
          <div className="mb-6 text-sm font-semibold text-black/40">
            {uiText.projectLabel.zh} {project.id}
          </div>

          <h1 className="text-4xl font-black tracking-tight md:text-6xl">{project.title.zh}</h1>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-12 space-y-8 leading-relaxed text-black/70">
            {project.content.zh.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-16 border-t border-black/10 pt-12">
            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-3 rounded-full bg-black px-6 py-3 font-semibold text-white transition hover:-translate-y-1"
            >
              {uiText.nextProject.zh}：{nextProject.title.zh}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
