import { projects, ProjectItem } from "@/content/projects";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  Users,
  Lightbulb,
  ShieldCheck,
  Target,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projects.items.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.items.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study | Prabhaw Kumar`,
    description: project.details.overview || project.description,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.details.overview || project.description,
      images: [
        {
          url: project.image,
          width: 1200,
          height: 675,
          alt: project.title,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const projectIndex = projects.items.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects.items[projectIndex];
  const nextProject =
    projects.items[(projectIndex + 1) % projects.items.length];

  return (
    <main className="min-h-screen pt-28 pb-32 relative overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      {/* Ambient background glows */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 blur-[160px] rounded-full" />
        <div className="absolute top-1/2 right-10 w-[600px] h-[600px] bg-blue-500/5 blur-[180px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12">
        {/* Back Navigation Bar */}
        <div className="mb-12 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass text-sm font-medium opacity-80 hover:opacity-100 hover:bg-[var(--foreground)]/10 transition-all active:scale-95 group border border-[var(--glass-border)]"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-emerald-400" />
            <span>Back to All Projects</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest opacity-60">
              {project.status}
            </span>
          </div>
        </div>

        {/* Project Header */}
        <header className="mb-12">
          <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold tracking-widest uppercase mb-6">
            {project.domain}
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-[1.1]">
            {project.title}
          </h1>

          <p className="text-xl md:text-2xl opacity-70 font-light leading-relaxed mb-8 max-w-3xl">
            {project.tagline}
          </p>

          {/* Quick Meta Info Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl glass border border-[var(--glass-border)] mb-10">
            <div>
              <span className="text-xs uppercase tracking-widest opacity-40 block mb-1">
                Role
              </span>
              <span className="text-sm font-semibold">{project.role}</span>
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest opacity-40 block mb-1">
                Timeline
              </span>
              <span className="text-sm font-semibold">{project.timeline}</span>
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest opacity-40 block mb-1">
                Domain
              </span>
              <span className="text-sm font-semibold">{project.domain}</span>
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest opacity-40 block mb-1">
                Links
              </span>
              <div className="flex items-center gap-3">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:underline text-sm font-semibold inline-flex items-center gap-1"
                  >
                    <Github className="w-4 h-4" /> Code
                  </a>
                )}
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:underline text-sm font-semibold inline-flex items-center gap-1"
                  >
                    <ExternalLink className="w-4 h-4" /> Live
                  </a>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Hero Image Showcase */}
        {project.image && (
          <div className="relative mb-16 overflow-hidden rounded-[2rem] border border-[var(--glass-border)] aspect-video shadow-2xl group">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
              sizes="(max-width: 1024px) 100vw, 1000px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/60 via-transparent to-transparent pointer-events-none" />
          </div>
        )}

        {/* Section 1: Problem Statement & Overview */}
        <section className="mb-16">
          <div className="glass p-8 md:p-12 rounded-[2.5rem] border border-[var(--glass-border)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Problem & Engineering Vision
              </h2>
            </div>

            <p className="text-lg opacity-80 leading-relaxed mb-8 font-light">
              {project.details.overview}
            </p>

            <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-[var(--glass-border)]">
              <div className="p-6 rounded-2xl bg-[var(--foreground)]/5 border border-[var(--glass-border)]">
                <div className="flex items-center gap-2 text-red-400 text-sm font-bold uppercase tracking-wider mb-3">
                  <Lightbulb className="w-4 h-4" /> The Challenge
                </div>
                <p className="text-sm opacity-70 leading-relaxed">
                  {project.details.problemStatement}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[var(--foreground)]/5 border border-[var(--glass-border)]">
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold uppercase tracking-wider mb-3">
                  <CheckCircle2 className="w-4 h-4" /> The Solution
                </div>
                <p className="text-sm opacity-70 leading-relaxed">
                  {project.details.solution}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Comprehensive Features Breakdown */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Sparkles className="w-6 h-6" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Key Features & Capabilities
            </h2>
          </div>

          <div className="space-y-8">
            {project.details.features.map((cat, i) => (
              <div
                key={i}
                className="glass p-8 rounded-[2rem] border border-[var(--glass-border)]"
              >
                <h3 className="text-xl font-bold mb-6 text-emerald-400">
                  {cat.category}
                </h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  {cat.items.map((item, j) => (
                    <div
                      key={j}
                      className="p-5 rounded-2xl bg-[var(--foreground)]/5 border border-[var(--glass-border)] hover:bg-[var(--foreground)]/10 transition-colors"
                    >
                      <h4 className="font-bold text-base mb-2">{item.name}</h4>
                      <p className="text-sm opacity-60 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Architecture & Technical Decisions */}
        <section className="mb-16">
          <div className="glass p-8 md:p-12 rounded-[2.5rem] border border-[var(--glass-border)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                <Cpu className="w-6 h-6" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                System Architecture & Key Decisions
              </h2>
            </div>

            <p className="text-base md:text-lg opacity-80 leading-relaxed mb-8 font-light">
              {project.details.architecture.summary}
            </p>

            <div className="space-y-4">
              {project.details.architecture.keyDecisions.map((dec, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-[var(--foreground)]/5 border border-[var(--glass-border)]"
                >
                  <h3 className="font-bold text-base md:text-lg mb-2 text-blue-400">
                    {dec.title}
                  </h3>
                  <p className="text-sm opacity-70 leading-relaxed">
                    {dec.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Categorized Tech Stack */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Layers className="w-6 h-6" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Categorized Tech Stack
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {project.details.categorizedTech.map((techGroup, i) => (
              <div
                key={i}
                className="glass p-6 rounded-[2rem] border border-[var(--glass-border)]"
              >
                <h3 className="text-lg font-bold mb-4 opacity-90">
                  {techGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {techGroup.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Use Cases & Target Audience */}
        <section className="mb-16">
          <div className="glass p-8 md:p-12 rounded-[2.5rem] border border-[var(--glass-border)]">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Users className="w-6 h-6" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Use Cases & Audience
              </h2>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-bold uppercase tracking-wider opacity-40 mb-4">
                Primary Target Audience
              </h3>
              <ul className="grid sm:grid-cols-2 gap-3">
                {project.details.targetAudience.map((aud, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm opacity-80"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{aud}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-[var(--glass-border)]">
              <h3 className="text-sm font-bold uppercase tracking-wider opacity-40 mb-4">
                Real-World Workflows
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {project.details.useCases.map((uc, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-[var(--foreground)]/5 border border-[var(--glass-border)]"
                  >
                    <h4 className="font-bold text-sm mb-2">{uc.title}</h4>
                    <p className="text-xs opacity-60 leading-relaxed">
                      {uc.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Challenges & Measured Learnings */}
        <section className="mb-20">
          <div className="glass p-8 md:p-12 rounded-[2.5rem] border border-[var(--glass-border)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Key Challenges & Technical Solutions
              </h2>
            </div>

            <div className="space-y-6">
              {project.details.challengesAndLearnings.map((item, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl bg-[var(--foreground)]/5 border border-[var(--glass-border)] space-y-3"
                >
                  <div className="text-sm font-semibold text-amber-400">
                    Challenge: {item.challenge}
                  </div>
                  <div className="text-sm opacity-80">
                    <span className="font-semibold text-emerald-400">
                      Engineered Fix:{" "}
                    </span>
                    {item.solution}
                  </div>
                  <div className="text-xs font-medium px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 w-fit border border-emerald-500/20">
                    Impact: {item.impact}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Navigation to Next Project */}
        <footer className="pt-8 border-t border-[var(--glass-border)] flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link
            href="/#projects"
            className="text-sm font-semibold opacity-60 hover:opacity-100 transition-opacity"
          >
            ← Back to All Projects
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[var(--foreground)] text-[var(--background)] font-bold text-sm hover:opacity-90 transition-all active:scale-95 group"
          >
            <span>Next Case Study: {nextProject.title.split("—")[0]}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </footer>
      </div>
    </main>
  );
}
