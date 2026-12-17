import Layout from "../components/Layout";
import Seo from "../components/Seo";
import s from "../styles/site.module.css";
import { experience, education } from "../data/experience";

const Experience = () => {
  return (
    <Layout>
      <Seo
        title="Experience – Muiez Arif"
        description="7+ years of full-stack and mobile engineering: Node.js, React, Next.js, React Native and native Android, for clients in the UK, Saudi Arabia and Germany."
        path="/experience"
      />

      <header className={`${s.wrap} ${s.pageHead}`}>
        <h1>Experience</h1>
        <p>7+ years across product companies and freelance work for clients in the UK, Saudi Arabia and Germany.</p>
        <a href="/api/cv" download="Muiez_Arif_CV.pdf" className={s.buttonGhost}>
          Download my CV (PDF)
        </a>
      </header>

      <section className={`${s.wrap} ${s.section}`} style={{ paddingTop: 0 }}>
        <ol className={s.timeline}>
          {experience.map((job) => (
            <li key={job.company + job.period} className={s.timelineItem}>
              <span className={s.period}>{job.period}</span>
              <div>
                <h3>{job.roles ? job.company : job.title}</h3>
                {!job.roles && <p className={s.company}>{job.company}</p>}
                <p className={s.jobMeta}>{[job.type, job.location].filter(Boolean).join(", ")}</p>
                {job.roles && (
                  <ul className={s.roles}>
                    {job.roles.map((r) => (
                      <li key={r.title}>
                        <strong>{r.title}</strong>
                        <span>{[r.type, r.period].filter(Boolean).join(", ")}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {job.description && <p>{job.description}</p>}
                {job.points.length > 0 && (
                  <ul className={s.bullets}>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
          <li className={s.timelineItem}>
            <span className={s.period}>{education.period}</span>
            <div>
              <h3>{education.degree}</h3>
              <p className={s.company}>{education.school}</p>
            </div>
          </li>
        </ol>
      </section>
    </Layout>
  );
};

export default Experience;
