import { ArrowLeft, Github, Globe } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LocaleSwitcher } from "@/components/locale-switcher";
import {
  getProject,
  getUi,
  isLanguage,
  type Language,
  projects,
  SITE_URL,
  t,
} from "@/content";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ["en", "ko"]) {
    for (const project of projects) {
      params.push({ locale, slug: project.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLanguage(raw)) return {};
  const locale = raw as Language;
  const project = getProject(slug);
  if (!project) return { title: "Not found" };

  const title = `${t(project.name, locale)} — ${
    locale === "ko" ? "조준형" : "Justin Cho"
  }`;
  const description = `${t(project.oneLine, locale)}. ${t(project.problem, locale)}`;
  const image = project.screenshots[0]?.src;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${locale}/projects/${slug}`,
      languages: {
        en: `${SITE_URL}/en/projects/${slug}`,
        ko: `${SITE_URL}/ko/projects/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      type: "article",
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLanguage(raw)) notFound();
  const locale = raw as Language;
  const project = getProject(slug);
  if (!project) notFound();

  const ui = getUi(locale);

  return (
    <div className="min-h-screen py-6 md:py-12">
      <div className="mx-auto max-w-[800px] px-4 md:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/${locale}`}
            className="inline-flex min-h-11 items-center text-gray-400 transition hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ArrowLeft size={20} className="mr-2" aria-hidden />
            {ui.labels.backToHome}
          </Link>
          <LocaleSwitcher locale={locale} />
        </div>

        <header className="mb-10">
          <div className="mb-3 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-gray-400">
              {ui.status[project.status]}
            </span>
            {project.timeline ? (
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-500">
                {t(project.timeline, locale)}
              </span>
            ) : null}
          </div>
          <h1 className="mb-3 text-3xl font-bold md:text-4xl">
            {t(project.name, locale)}
          </h1>
          <p className="mb-2 text-xl text-gray-300">
            {t(project.oneLine, locale)}
          </p>
          <p className="mb-6 text-gray-400">{t(project.summary, locale)}</p>

          <div className="flex flex-wrap gap-3">
            {project.links.live ? (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-foreground px-4 py-2 font-medium text-background transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Globe size={18} aria-hidden />
                {ui.labels.live}
              </a>
            ) : null}
            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-4 py-2 font-medium transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Github size={18} aria-hidden />
                {project.links.githubSecondary
                  ? project.links.github.replace("https://github.com/", "")
                  : ui.labels.viewCode}
              </a>
            ) : null}
            {project.links.githubSecondary ? (
              <a
                href={project.links.githubSecondary}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-4 py-2 font-medium transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Github size={18} aria-hidden />
                {project.links.githubSecondary.replace(
                  "https://github.com/",
                  "",
                )}
              </a>
            ) : null}
          </div>
        </header>

        {project.screenshots[0] ? (
          <figure className="relative mb-12 aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <Image
              src={project.screenshots[0].src}
              alt={t(project.screenshots[0].alt, locale)}
              fill
              className="object-cover object-top"
              sizes="(max-width: 800px) 100vw, 800px"
              priority
            />
            {project.screenshots[0].caption ? (
              <figcaption className="absolute right-0 bottom-0 left-0 bg-black/60 px-4 py-2 text-xs text-gray-300">
                {t(project.screenshots[0].caption, locale)}
              </figcaption>
            ) : null}
          </figure>
        ) : null}

        <div className="space-y-12">
          <section>
            <h2 className="mb-3 text-2xl font-bold">{ui.labels.overview}</h2>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-gray-500">{ui.labels.myRole}</dt>
                <dd className="text-gray-300">{t(project.role, locale)}</dd>
              </div>
              {project.team ? (
                <div>
                  <dt className="text-sm text-gray-500">Team</dt>
                  <dd className="text-gray-300">{t(project.team, locale)}</dd>
                </div>
              ) : null}
            </dl>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold">{ui.labels.context}</h2>
            <p className="leading-relaxed text-gray-300">
              {t(project.context, locale)}
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold">{ui.labels.users}</h2>
            <ul className="list-disc space-y-2 pl-5 text-gray-300">
              {project.users.map((user) => (
                <li key={t(user, locale)}>{t(user, locale)}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold">{ui.labels.problem}</h2>
            <p className="leading-relaxed text-gray-300">
              {t(project.problem, locale)}
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold">{ui.labels.constraints}</h2>
            <ul className="list-disc space-y-2 pl-5 text-gray-300">
              {project.constraints.map((item) => (
                <li key={t(item, locale)}>{t(item, locale)}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold">{ui.labels.ownership}</h2>
            <ul className="list-disc space-y-2 pl-5 text-gray-300">
              {project.ownership.map((item) => (
                <li key={t(item, locale)}>{t(item, locale)}</li>
              ))}
            </ul>
          </section>

          {project.discovery?.length ? (
            <section>
              <h2 className="mb-3 text-2xl font-bold">{ui.labels.discovery}</h2>
              <ul className="list-disc space-y-2 pl-5 text-gray-300">
                {project.discovery.map((item) => (
                  <li key={t(item, locale)}>{t(item, locale)}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.phases?.length ? (
            <section>
              <h2 className="mb-4 text-2xl font-bold">
                {ui.labels.buildTimeline}
              </h2>
              <ol className="space-y-4">
                {project.phases.map((phase, index) => (
                  <li
                    key={t(phase.title, locale)}
                    className="relative rounded-xl border border-white/10 bg-white/[0.03] p-5 pl-14"
                  >
                    <span
                      className="absolute top-5 left-5 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-xs font-medium text-gray-400"
                      aria-hidden
                    >
                      {index + 1}
                    </span>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-semibold">
                        {t(phase.title, locale)}
                      </h3>
                      <span className="text-sm text-gray-500">
                        {t(phase.when, locale)}
                      </span>
                    </div>
                    <p className="mt-2 leading-relaxed text-gray-300">
                      {t(phase.body, locale)}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <section>
            <h2 className="mb-3 text-2xl font-bold">{ui.labels.solution}</h2>
            <p className="leading-relaxed text-gray-300">
              {t(project.solution, locale)}
            </p>
          </section>

          {project.architecture ? (
            <section>
              <h2 className="mb-3 text-2xl font-bold">
                {ui.labels.architecture}
              </h2>
              <p className="mb-4 leading-relaxed text-gray-300">
                {t(project.architecture.summary, locale)}
              </p>
              <ul className="list-disc space-y-2 pl-5 text-gray-300">
                {project.architecture.components.map((item) => (
                  <li key={t(item, locale)}>{t(item, locale)}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.decisions.length > 0 ? (
            <section>
              <h2 className="mb-4 text-2xl font-bold">
                {ui.labels.keyDecision}
              </h2>
              <div className="space-y-4">
                {project.decisions.map((decision) => (
                  <div
                    key={t(decision.title, locale)}
                    className="rounded-xl border border-white/10 bg-white/5 p-5"
                  >
                    <h3 className="font-semibold">
                      {t(decision.title, locale)}
                    </h3>
                    <p className="mt-2 text-sm text-gray-400">
                      {t(decision.context, locale)}
                    </p>
                    <p className="mt-2 text-gray-300">
                      {t(decision.decision, locale)}
                    </p>
                    <p className="mt-2 text-sm text-gray-500">
                      Trade-off: {t(decision.tradeoff, locale)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {project.deployment ? (
            <section>
              <h2 className="mb-3 text-2xl font-bold">
                {ui.labels.deployment}
              </h2>
              <p className="leading-relaxed text-gray-300">
                {t(project.deployment, locale)}
              </p>
              {project.operations?.length ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-300">
                  {project.operations.map((item) => (
                    <li key={t(item, locale)}>{t(item, locale)}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ) : null}

          {project.impact.length > 0 ? (
            <section>
              <h2 className="mb-4 text-2xl font-bold">{ui.labels.result}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {project.impact.map((item) => (
                  <div
                    key={t(item.label, locale)}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div className="text-2xl font-bold">{item.value}</div>
                    <div className="mt-1 text-gray-300">
                      {t(item.label, locale)}
                    </div>
                    <div className="mt-1 text-xs text-gray-500">
                      {ui.scope[item.scope]}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {project.lessons?.length ? (
            <section>
              <h2 className="mb-3 text-2xl font-bold">{ui.labels.lessons}</h2>
              <ul className="list-disc space-y-2 pl-5 text-gray-300">
                {project.lessons.map((item) => (
                  <li key={t(item, locale)}>{t(item, locale)}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <section>
            <h2 className="mb-3 text-2xl font-bold">
              {ui.labels.technologies}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-2xl font-bold">{ui.labels.evidence}</h2>
            <ul className="space-y-2 text-gray-300">
              {project.links.live ? (
                <li>
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-white"
                  >
                    {project.links.live}
                  </a>
                </li>
              ) : null}
              {project.links.github ? (
                <li>
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-white"
                  >
                    {project.links.github}
                  </a>
                </li>
              ) : null}
              {project.links.githubSecondary ? (
                <li>
                  <a
                    href={project.links.githubSecondary}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-white"
                  >
                    {project.links.githubSecondary}
                  </a>
                </li>
              ) : null}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
