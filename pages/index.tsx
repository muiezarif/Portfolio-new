import type { NextPage } from "next";
import Link from "next/link";
import { useState } from "react";
import Layout from "../components/Layout";
import Seo from "../components/Seo";
import BuildBoard from "../components/BuildBoard";
import { CheckIcon, MailIcon, WhatsAppIcon } from "../components/Icons";
import s from "../styles/site.module.css";
import { SITE, bookingHref, bookingIsExternal, whatsappHref, socialProfiles } from "../lib/site";
import { featuredProjects, publishedProjects } from "../data/projects";

const offers = [
  {
    name: "Launch MVP",
    forWho: "For non-technical founders with an idea and a budget, but no tech team.",
    points: [
      "Web or mobile app, plus the backend",
      "Login, payments and an admin panel",
      "Deployed to your own accounts",
      "Code in your GitHub from day one",
    ],
    timeline: "4–6 weeks",
    price: "From $5,000",
    note: "Need web and mobile, or an AI feature? MVP Plus takes 6–8 weeks, from $9,000.",
    primary: true,
  },
  {
    name: "Fractional CTO",
    forWho: "For founders who have launched and need a senior tech lead, without a full-time hire.",
    points: [
      "Up to about 20 hours a month of fixes and features",
      "Tech decisions, code reviews and vendor checks",
      "Help hiring and interviewing your first developers",
      "A monthly planning call, and replies within 24 hours on weekdays",
    ],
    timeline: "Month to month",
    price: "From $1,500/mo",
    note: "Most MVP clients can move straight onto this after launch.",
    primary: false,
  },
];

const steps = [
  {
    title: "Discovery",
    time: "Week 1",
    text: "We agree what v1 needs, and what it doesn't. You get a clickable prototype, a tech plan and a fixed price.",
  },
  {
    title: "Build",
    time: "Weeks 2–5",
    text: "A demo call every week and short daily updates, so you always know where things stand.",
  },
  {
    title: "Launch",
    time: "Week 6",
    text: "I deploy to your accounts, handle the app store submissions and hand everything over.",
  },
  {
    title: "Ongoing",
    time: "Optional",
    text: "Keep me on as your part-time CTO, or take it in-house with clean code and docs. Your call.",
  },
];

const emptyForm = { name: "", email: "", subject: "", message: "", website: "" };

const Home: NextPage = () => {
  const [form, setForm] = useState(emptyForm);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"" | "success" | "error">("");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm(emptyForm);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    setSending(false);
  };

  const external = bookingIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <Layout>
      <Seo
        title="Muiez Arif – MVPs and fractional CTO for founders"
        description="I help founders launch booking, marketplace and operations apps (web + mobile) in 6 weeks, then stay on as their part-time CTO. 7+ years of full-stack and mobile engineering."
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: SITE.name,
          url: SITE.url,
          jobTitle: "Full-stack & mobile engineer, fractional CTO",
          description: SITE.tagline,
          sameAs: socialProfiles,
        }}
      />

      {/* Hero */}
      <section className={s.hero}>
        <div className={`${s.wrap} ${s.heroGrid}`}>
          <div>
            <h1 className={s.heroTitle}>I help founders launch booking, marketplace and operations apps in 6&nbsp;weeks.</h1>
            <p className={s.heroLead}>
              Web, mobile and backend, built by one senior engineer who owns the whole thing. After launch, I can stay
              on as your part-time CTO.
            </p>
            <div className={s.heroActions}>
              <a href={bookingHref} className={s.button} {...external}>
                Book a free 30-minute call
              </a>
              <a href="#services" className={s.buttonGhost}>
                Services and prices
              </a>
            </div>
            <p className={s.heroProof}>
              Muiez Arif, full-stack and mobile engineer. 7+ years building web and mobile products for clients in the
              UK, Saudi Arabia and Germany.
            </p>
          </div>
          <BuildBoard />
        </div>
      </section>

      {/* Services */}
      <section id="services" className={`${s.section} ${s.sectionWhite}`}>
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <h2>Two ways to work together</h2>
            <p>Most founders start with an MVP. Many keep me on afterwards, so the product keeps moving after launch.</p>
          </div>
          <div className={s.offers}>
            {offers.map((o) => (
              <article key={o.name} className={`${s.offer} ${o.primary ? s.offerPrimary : ""}`}>
                <h3>{o.name}</h3>
                <p className={s.offerFor}>{o.forWho}</p>
                <ul className={s.checks}>
                  {o.points.map((p) => (
                    <li key={p}>
                      <CheckIcon />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div className={s.offerTerms}>
                  <span className={s.offerTime}>{o.timeline}</span>
                  <span className={s.offerPrice}>{o.price}</span>
                </div>
                <p className={s.offerNote}>{o.note}</p>
              </article>
            ))}
          </div>
          <div className={s.sprint}>
            <p>
              <strong>Not ready to commit to a full build?</strong> Start with a 1-week discovery sprint, from $500 and
              credited to the build if you go ahead. You get a clear scope, a clickable prototype, a tech plan and a
              fixed quote.
            </p>
            <a href={bookingHref} className={s.textLink} {...external}>
              Ask about a sprint
            </a>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className={s.section}>
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <h2>How a build works</h2>
            <p>The same four steps every time, so you know what happens each week and what you&apos;re paying for.</p>
          </div>
          <ol className={s.steps}>
            {steps.map((step, i) => (
              <li key={step.title} className={s.step}>
                <span className={s.stepNo}>{i + 1}</span>
                <h3>{step.title}</h3>
                <span className={s.stepTime}>{step.time}</span>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <ul className={s.assurances}>
            <li>
              <strong>Milestone payments</strong>
              <span>40% to start, 30% at the mid-point demo and 30% at launch.</span>
            </li>
            <li>
              <strong>You own everything</strong>
              <span>The code, the accounts and the IP are yours.</span>
            </li>
            <li>
              <strong>Time zones that work</strong>
              <span>
                I&apos;m in Pakistan (UTC+5). I take calls in UK and EU afternoons and US East Coast mornings, with
                written updates in between.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Work */}
      <section id="work" className={`${s.section} ${s.sectionWhite}`}>
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <h2>Selected work</h2>
            <p>Booking platforms, retail tools and AI features I&apos;ve built for clients.</p>
          </div>
          <ul className={s.workList}>
            {featuredProjects.map((p) => (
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
          <p className={s.moreLink}>
            <Link href="/portfolio" className={s.textLink}>
              See all {publishedProjects.length} projects
            </Link>
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className={s.section}>
        <div className={`${s.wrap} ${s.about}`}>
          <h2>About me</h2>
          <div className={s.aboutBody}>
            <p>
              I&apos;m Muiez, a full-stack and mobile engineer with 7+ years of experience. I&apos;ve built booking
              platforms, a delivery dispatch system that&apos;s still running in production, clinic and hospital
              software, retail POS apps, and AI features for mobile apps.
            </p>
            <p>
              I&apos;ve also seen good products never make it to launch: scope that kept growing, nobody owning the
              technical decisions, and money spent before anyone tested the idea. So I keep v1 small, ship it fast, and
              stay around after launch so it doesn&apos;t stall.
            </p>
            <p>
              You work with me directly, with no account managers and no hand-offs. I mostly build with React and
              Next.js, Node.js, React Native and native iOS and Android, with MongoDB or PostgreSQL, Stripe and OpenAI.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={`${s.section} ${s.contactBand}`}>
        <div className={`${s.wrap} ${s.contactGrid}`}>
          <div>
            <h2>Tell me what you&apos;re building</h2>
            <p className={s.contactLead}>
              In a free 30-minute call we&apos;ll go through your idea, what to cut from v1, a sensible stack and a
              realistic budget and timeline. You leave with useful advice even if we don&apos;t work together.
            </p>
            {bookingIsExternal && (
              <a href={bookingHref} className={s.button} {...external}>
                Book a free 30-minute call
              </a>
            )}
            <ul className={s.contactDirect}>
              <li>
                <a href={`mailto:${SITE.email}`}>
                  <MailIcon />
                  <span>{SITE.email}</span>
                </a>
              </li>
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  <span>WhatsApp {SITE.whatsappDisplay}</span>
                </a>
              </li>
            </ul>
          </div>

          <form className={s.form} onSubmit={onSubmit} noValidate={false}>
            <div className={s.honeypot} aria-hidden="true">
              <label>
                Leave this empty
                <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
              </label>
            </div>
            <div className={s.field}>
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" type="text" autoComplete="name" maxLength={100} required value={form.name} onChange={onChange} />
            </div>
            <div className={s.field}>
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" maxLength={200} required value={form.email} onChange={onChange} />
            </div>
            <div className={s.field}>
              <label htmlFor="subject">What are you building?</label>
              <input
                id="subject"
                name="subject"
                type="text"
                maxLength={150}
                required
                placeholder="e.g. a booking app for salons"
                value={form.subject}
                onChange={onChange}
              />
            </div>
            <div className={s.field}>
              <label htmlFor="message">Tell me more</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                maxLength={5000}
                required
                placeholder="Where you are now, and when you'd like to launch."
                value={form.message}
                onChange={onChange}
              />
            </div>
            <button type="submit" className={s.button} disabled={sending}>
              {sending ? "Sending…" : "Send message"}
            </button>
            {status === "success" && (
              <p className={`${s.formStatus} ${s.formOk}`} role="status">
                Message sent. I&apos;ll reply within one working day.
              </p>
            )}
            {status === "error" && (
              <p className={`${s.formStatus} ${s.formError}`} role="alert">
                Your message didn&apos;t send. Email me at <a href={`mailto:${SITE.email}`}>{SITE.email}</a> instead.
              </p>
            )}
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
