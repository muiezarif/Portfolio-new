import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import Layout from "../../components/Layout";
import Seo from "../../components/Seo";
import s from "../../styles/site.module.css";
import { caseStudyProjects, type Project } from "../../data/projects";
import { bookingHref, bookingIsExternal } from "../../lib/site";

type Props = { project: Project };

const CaseStudyPage = ({ project }: Props) => {
  const cs = project.caseStudy || {};
  const facts = [
    { label: "Client", value: cs.client },
    { label: "Type", value: project.type },
    { label: "Stack", value: project.tech },
    { label: "Timeline", value: cs.timeline },
  ].filter((f) => f.value);

  return (
    <Layout>
      <Seo
        title={`${project.title} case study – Muiez Arif`}
        description={project.summary}
        path={`/work/${project.slug}`}
        image={cs.images?.[0]?.src}
      />

      <article className={`${s.wrap} ${s.section}`} style={{ paddingTop: "clamp(2.5rem, 6vw, 4rem)" }}>
        <div className={s.article}>
          <Link href="/portfolio" className={s.backLink}>
            All work
          </Link>
          <h1 className={s.heroTitle} style={{ maxWidth: "none" }}>
            {project.title}
          </h1>
          <p className={s.heroLead}>{project.summary}</p>

          <dl className={s.facts} style={{ marginTop: "2rem" }}>
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          {cs.loomUrl && (
            <p>
              <a href={cs.loomUrl} target="_blank" rel="noopener noreferrer" className={s.buttonGhost}>
                Watch the 2-minute walkthrough
              </a>
            </p>
          )}

          {cs.problem && (
            <section>
              <h2>The problem</h2>
              <p>{cs.problem}</p>
            </section>
          )}

          {cs.built && cs.built.length > 0 && (
            <section>
              <h2>What I built</h2>
              <ul>
                {cs.built.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </section>
          )}

          {cs.role && (
            <section>
              <h2>My role</h2>
              <p>{cs.role}</p>
            </section>
          )}

          {cs.challenge && (
            <section>
              <h2>The hardest part</h2>
              <p>{cs.challenge}</p>
            </section>
          )}

          {cs.status && (
            <section>
              <h2>Where it is now</h2>
              <p>{cs.status}</p>
            </section>
          )}

          {cs.images && cs.images.length > 0 && (
            <section className={s.shots}>
              {cs.images.map((img) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={img.src} src={img.src} alt={img.alt} loading="lazy" />
              ))}
            </section>
          )}

          {cs.liveUrl && (
            <p style={{ marginTop: "2rem" }}>
              <a href={cs.liveUrl} target="_blank" rel="noopener noreferrer" className={s.textLink}>
                Visit the live product
              </a>
            </p>
          )}
        </div>

        <div className={s.ctaPanel} style={{ marginTop: "clamp(3rem, 7vw, 5rem)" }}>
          <div>
            <h2>Building something similar?</h2>
            <p>Book a free 30-minute call. You&apos;ll get a suggested v1 scope, a stack and a realistic budget.</p>
          </div>
          <a
            href={bookingHref}
            className={s.button}
            {...(bookingIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            Book a free 30-minute call
          </a>
        </div>
      </article>
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: caseStudyProjects.map((p) => ({ params: { slug: p.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const project = caseStudyProjects.find((p) => p.slug === params?.slug);
  if (!project) return { notFound: true };
  return { props: { project: JSON.parse(JSON.stringify(project)) } };
};

export default CaseStudyPage;
