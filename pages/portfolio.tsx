import Link from "next/link";
import Layout from "../components/Layout";
import Seo from "../components/Seo";
import s from "../styles/site.module.css";
import { publishedProjects } from "../data/projects";
import { bookingHref, bookingIsExternal } from "../lib/site";

const Portfolio = () => {
  const withCaseStudy = publishedProjects.filter((p) => p.caseStudy);
  const others = publishedProjects.filter((p) => !p.caseStudy);

  return (
    <Layout>
      <Seo
        title="Work – Muiez Arif"
        description="Booking platforms, retail EPOS, healthcare, AI and marketplace apps I've built for clients in the UK, Saudi Arabia and Germany."
        path="/portfolio"
      />

      <header className={`${s.wrap} ${s.pageHead}`}>
        <h1>Work</h1>
        <p>Web and mobile products I&apos;ve built over 7+ years. The case studies show what I built and how.</p>
      </header>

      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: 0 }}>
        <h2 className={s.subhead}>Case studies</h2>
        <ul className={s.workList}>
          {withCaseStudy.map((p) => (
            <li key={p.slug} className={s.workItem}>
              <Link href={`/work/${p.slug}`} className={s.workLink}>
                <div>
                  <h3 className={s.workTitle}>{p.title}</h3>
                  {p.caseStudy?.client && <p className={s.workClient}>{p.caseStudy.client}</p>}
                </div>
                <div>
                  <p className={s.workSummary}>{p.summary}</p>
                  {p.tech && <p className={s.workStack}>{p.tech}</p>}
                </div>
                <span className={s.workCta}>Read the case study</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${s.section} ${s.sectionWhite}`}>
        <div className={s.wrap}>
          <h2 className={s.subhead}>More projects</h2>
          <ul className={s.projectGrid}>
            {others.map((p) => (
              <li key={p.slug}>
                <h3>{p.title}</h3>
                <p className={s.projectType}>{p.type}</p>
                <p>{p.details || p.summary}</p>
                {p.tech && <p className={s.workStack}>{p.tech}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <div className={s.ctaPanel}>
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
        </div>
      </section>
    </Layout>
  );
};

export default Portfolio;
