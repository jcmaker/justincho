import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ProjectCard } from "@/components/project-card";
import { SocialLinks } from "@/components/social-links";
import {
  awards,
  capabilities,
  EDUCATION,
  experience,
  getAdditionalProjects,
  getFeaturedProjects,
  getLabProjects,
  getUi,
  isLanguage,
  type Language,
  outcomes,
  PROFILE,
  RESUME_FILES,
  SOCIAL,
  skillGroups,
  t,
} from "@/content";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLanguage(raw)) notFound();
  const locale = raw as Language;
  const ui = getUi(locale);
  const featured = getFeaturedProjects();
  const additional = getAdditionalProjects();
  const lab = getLabProjects();
  const resumePath = RESUME_FILES[locale];

  const nav = [
    { id: "projects", label: ui.sections.projects },
    { id: "experience", label: ui.sections.experience },
    { id: "skills", label: ui.sections.skills },
    { id: "contact", label: ui.sections.contact },
  ];

  return (
    <div className="min-h-screen">
      <div className="lg:flex lg:min-h-screen">
        <aside className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[40%] lg:max-w-[480px] lg:flex-col lg:overflow-hidden px-6 py-8 md:px-10 lg:px-12 lg:py-10">
          <div className="min-w-0">
            <div className="mb-4 h-14 w-14 overflow-hidden rounded-full md:h-16 md:w-16">
              <Image
                src="/profile.jpeg"
                alt={locale === "ko" ? PROFILE.nameKo : PROFILE.nameEn}
                width={64}
                height={64}
                className="h-full w-full object-cover"
                priority
              />
            </div>

            <p className="text-xs tracking-wide text-gray-400 md:text-sm">
              {ui.eyebrow}
            </p>
            <h1 className="mt-1.5 text-3xl font-bold leading-tight lg:text-4xl">
              {locale === "ko" ? PROFILE.nameKo : PROFILE.nameEn}
            </h1>
            <p className="mt-2 text-base leading-snug text-gray-300 md:text-lg">
              {ui.headline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-pretty text-gray-400">
              {ui.description}
            </p>
            <p className="mt-2 text-sm text-gray-500">{ui.availability}</p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href="#projects"
                className="inline-flex min-h-10 items-center rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-black transition hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {ui.ctaPrimary}
              </a>
              <a
                href={resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center rounded-lg border border-white/15 px-3.5 py-2 text-sm text-gray-200 transition hover:border-white/25 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {ui.ctaResume}
              </a>
              <a
                href={resumePath}
                download
                className="inline-flex min-h-10 items-center rounded-lg border border-white/15 px-3.5 py-2 text-sm text-gray-200 transition hover:border-white/25 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {ui.ctaDownload}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
              <SocialLinks />
              <div className="hidden h-4 w-px bg-white/[0.1] sm:block" />
              <LocaleSwitcher locale={locale} />
            </div>

            <nav
              className="mt-7 hidden flex-col gap-2.5 [@media(min-height:860px)]:lg:flex"
              aria-label={ui.navAria}
            >
              {nav.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="group flex items-center gap-3 py-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="text-xs text-gray-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-8 bg-gray-600 transition-all group-hover:w-12 group-hover:bg-gray-300" />
                  <span className="text-xs tracking-[0.2em] text-gray-500 uppercase transition-colors group-hover:text-white">
                    {item.label}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <main
          id="content"
          className="flex-1 px-6 py-10 md:px-10 lg:px-12 lg:py-16"
        >
          <section id="outcomes" className="mb-16 scroll-mt-16">
            <h2 className="mb-8 text-xs tracking-[0.2em] text-gray-500 uppercase">
              —— {ui.sections.outcomes}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {outcomes.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <div className="text-3xl font-bold tracking-tight">
                    {item.value}
                  </div>
                  <div className="mt-2 font-medium text-gray-200">
                    {t(item.label, locale)}
                  </div>
                  <div className="mt-1 text-sm text-gray-500">
                    {t(item.detail, locale)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="projects" className="mb-16 scroll-mt-16">
            <h2 className="mb-8 text-xs tracking-[0.2em] text-gray-500 uppercase">
              —— {ui.sections.projects}
            </h2>
            <div className="grid gap-5">
              {featured.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  locale={locale}
                />
              ))}
            </div>
          </section>

          <section id="experience" className="mb-16 scroll-mt-16">
            <h2 className="mb-8 text-xs tracking-[0.2em] text-gray-500 uppercase">
              —— {ui.sections.experience}
            </h2>
            <div className="space-y-10">
              {experience.map((job) => (
                <div key={job.id}>
                  <div className="text-lg font-medium">
                    {t(job.title, locale)}
                  </div>
                  <div className="mb-3 text-sm text-gray-400">
                    {t(job.when, locale)}
                  </div>
                  <ul className="mt-2 space-y-2 text-sm text-gray-300 md:text-base">
                    {job.bullets.map((bullet) => (
                      <li key={t(bullet, locale)} className="flex gap-2">
                        <span className="flex-shrink-0 select-none text-gray-600">
                          —
                        </span>
                        <span>{t(bullet, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="how" className="mb-16 scroll-mt-16">
            <h2 className="mb-8 text-xs tracking-[0.2em] text-gray-500 uppercase">
              —— {ui.sections.how}
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {capabilities.map((cap) => (
                <div
                  key={cap.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <h3 className="font-semibold">{t(cap.title, locale)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">
                    {t(cap.body, locale)}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-gray-500">{ui.howNote}</p>
          </section>

          <section id="additional" className="mb-16 scroll-mt-16">
            <h2 className="mb-8 text-xs tracking-[0.2em] text-gray-500 uppercase">
              —— {ui.sections.additional}
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {additional.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  locale={locale}
                  compact
                />
              ))}
            </div>
          </section>

          {lab.length > 0 ? (
            <section id="lab" className="mb-16 scroll-mt-16">
              <h2 className="mb-8 text-xs tracking-[0.2em] text-gray-500 uppercase">
                —— {ui.sections.lab}
              </h2>
              <div className="grid gap-4">
                {lab.map((project) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    locale={locale}
                    compact
                  />
                ))}
              </div>
            </section>
          ) : null}

          <section id="education" className="mb-16 scroll-mt-16">
            <h2 className="mb-8 text-xs tracking-[0.2em] text-gray-500 uppercase">
              —— {ui.sections.education}
            </h2>
            <div className="font-medium">
              {locale === "ko" ? EDUCATION.schoolKo : EDUCATION.schoolEn}
            </div>
            <div className="text-gray-300">
              {locale === "ko"
                ? EDUCATION.departmentKo
                : EDUCATION.departmentEn}
            </div>
            <div className="mt-1 text-sm text-gray-500">
              {locale === "ko"
                ? `${EDUCATION.periodKo} · ${EDUCATION.gpaKo}`
                : `${EDUCATION.periodEn} · ${EDUCATION.gpaEn}`}
            </div>
            <p className="mt-3 max-w-2xl text-sm text-gray-400">
              {locale === "ko" ? EDUCATION.noteKo : EDUCATION.noteEn}
            </p>
          </section>

          <section id="awards" className="mb-16 scroll-mt-16">
            <h2 className="mb-8 text-xs tracking-[0.2em] text-gray-500 uppercase">
              —— {ui.sections.awards}
            </h2>
            <div className="space-y-4">
              {awards.map((award) => (
                <div
                  key={`${award.year}-${t(award.name, locale)}`}
                  className="flex flex-col gap-1 py-2 md:flex-row md:items-center md:justify-between"
                >
                  <span className="font-medium">{t(award.name, locale)}</span>
                  <span className="flex-shrink-0 text-sm text-gray-400">
                    {award.year}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section id="skills" className="mb-16 scroll-mt-16">
            <h2 className="mb-8 text-xs tracking-[0.2em] text-gray-500 uppercase">
              —— {ui.sections.skills}
            </h2>
            <div className="space-y-6">
              {skillGroups.map((group) => (
                <div key={group.id}>
                  <h3 className="mb-3 text-sm font-medium text-gray-400">
                    {t(group.label, locale)}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section
            id="contact"
            className="mb-8 scroll-mt-16 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8"
          >
            <h2 className="text-2xl font-bold">{ui.contactHeadline}</h2>
            <p className="mt-3 text-gray-400">{ui.contactBody}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SOCIAL.email}
                className="inline-flex min-h-11 items-center rounded-lg bg-white px-4 py-2 text-sm font-medium text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {ui.emailMe}
              </a>
              <Link
                href={SOCIAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg border border-white/15 px-4 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {ui.viewGithub}
              </Link>
              <Link
                href={SOCIAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-lg border border-white/15 px-4 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {ui.viewLinkedin}
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
