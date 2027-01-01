import type { ReactNode } from "react";
import Layout from "./Layout";
import Seo from "./Seo";
import s from "../styles/site.module.css";
import { SITE } from "../lib/site";

interface Props {
  name: string;
  slug: string;
  updated: string;
  /** What people save in the app, as in "your roofs and prices". */
  stores: string;
  children?: ReactNode;
}

/** Privacy policy for an Android app that keeps everything on the phone. Linked from Google Play: keep the addresses working. */
const AppPrivacy = ({ name, slug, updated, stores, children }: Props) => (
  <Layout>
    <Seo
      title={`${name} privacy policy`}
      description={`${name} keeps ${stores} on your phone. No account, no ads and no tracking.`}
      path={`/${slug}/privacy`}
    />

    <article className={`${s.wrap} ${s.section}`} style={{ paddingTop: "clamp(2.5rem, 6vw, 4rem)" }}>
      <div className={s.article}>
        <h1 className={s.heroTitle} style={{ maxWidth: "none" }}>
          {name} privacy policy
        </h1>
        <p className={s.heroLead}>
          {name} keeps {stores} on your phone. It has no account, no ads and no tracking, and it doesn&apos;t send your
          data to me.
        </p>
        <p>
          Last updated {updated}. This policy covers the {name} app for Android, made by {SITE.name}.
        </p>

        <section>
          <h2>What the app stores</h2>
          <p>
            The app stores {stores}, and your settings. All of it is saved in the app&apos;s own storage on your phone. I
            can&apos;t see it.
          </p>
          {children}
        </section>

        <section>
          <h2>When data leaves your phone</h2>
          <ul>
            <li>
              <strong>When you share something.</strong> Backups and other files go only to the app or person you choose.
            </li>
            <li>
              <strong>Android backup.</strong> If backup is turned on in your phone&apos;s settings, Android may include
              the app&apos;s data in your own Google backup. Google handles that backup, and you can turn it off in your
              phone&apos;s settings.
            </li>
            <li>
              <strong>Purchases and ratings.</strong> If you buy something in the app or rate it, Google Play handles it.
              The app only learns whether your Google account owns the purchase. It never sees your card details.
            </li>
          </ul>
        </section>

        <section>
          <h2>Age range</h2>
          <p>
            Some laws, such as California&apos;s, require apps to ask for the user&apos;s age range. Where one applies, the
            app asks Google Play for a range such as &ldquo;18 or over&rdquo;, never a birth date. The app
            doesn&apos;t save the answer or send it to anyone, and uses it for nothing else.
          </p>
        </section>

        <section>
          <h2>Deleting your data</h2>
          <p>
            You can delete records in the app. To remove everything, clear the app&apos;s storage in your phone&apos;s
            settings or uninstall it. Files you have shared, and any Google backup, stay where they are until you delete
            them there.
          </p>
        </section>

        <section>
          <h2>Children</h2>
          <p>{name} is made for adults. It isn&apos;t aimed at children.</p>
        </section>

        <section>
          <h2>Changes and questions</h2>
          <p>
            If this policy changes, I&apos;ll update this page and the date at the top. For any question about privacy,
            write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
        </section>
      </div>
    </article>
  </Layout>
);

export default AppPrivacy;
