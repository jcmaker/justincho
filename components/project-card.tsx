import Image from "next/image";
import Link from "next/link";
import { getUi, type Language, type ProjectCaseStudy, t } from "@/content";

const scopeLabel = {
  en: {
    individual: "Individual ownership",
    team: "Team adoption",
    product: "Product outcome",
  },
  ko: {
    individual: "개인 오너십",
    team: "팀 도입",
    product: "제품 성과",
  },
} as const;

export function ProjectCard({
  project,
  locale,
  compact = false,
}: {
  project: ProjectCaseStudy;
  locale: Language;
  compact?: boolean;
}) {
  const ui = getUi(locale);
  const href = `/${locale}/projects/${project.slug}`;
  const primaryImpact = project.impact[0];
  const thumb = project.screenshots[0];

  return (
    <Link
      href={href}
      className="group block rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:p-6"
    >
      <div className={compact ? "" : "md:flex md:gap-6"}>
        {!compact && thumb ? (
          <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-white/5 md:mb-0 md:w-48 md:flex-shrink-0">
            <Image
              src={thumb.src}
              alt={t(thumb.alt, locale)}
              fill
              className="object-cover object-top transition duration-300 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 192px"
            />
          </div>
        ) : null}

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-xs text-gray-400">
              {ui.status[project.status]}
            </span>
            <span className="text-xs tracking-wide text-gray-500 uppercase">
              {t(project.category, locale)}
            </span>
          </div>

          <h3 className="text-xl font-bold transition-colors group-hover:text-white md:text-2xl">
            {t(project.name, locale)}
          </h3>
          <p className="mt-2 text-gray-400">{t(project.oneLine, locale)}</p>

          <dl className="mt-4 grid gap-2 text-sm text-gray-300 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-gray-500">{ui.labels.role}</dt>
              <dd>{t(project.role, locale)}</dd>
            </div>
            {primaryImpact ? (
              <div>
                <dt className="text-xs text-gray-500">{ui.labels.impact}</dt>
                <dd>
                  {primaryImpact.value} — {t(primaryImpact.label, locale)}
                  <span className="mt-0.5 block text-xs text-gray-500">
                    {scopeLabel[locale][primaryImpact.scope]}
                  </span>
                </dd>
              </div>
            ) : null}
          </dl>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.cardTechnologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 px-2 py-1 text-xs text-gray-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
