import Layout from "../../components/Layout";
import Seo from "../../components/Seo";
import s from "../../styles/site.module.css";
import { SITE } from "../../lib/site";

// Linked from the CrumbCost listing on Google Play. Keep this address working for as long as the app is listed.
const CrumbCostPrivacy = () => (
  <Layout>
    <Seo
      title="CrumbCost privacy policy"
      description="CrumbCost keeps your recipes and prices on your phone. No account, no ads and no tracking."
      path="/crumbcost/privacy"
    />

    <article className={`${s.wrap} ${s.section}`} style={{ paddingTop: "clamp(2.5rem, 6vw, 4rem)" }}>
      <div className={s.article}>
        <h1 className={s.heroTitle} style={{ maxWidth: "none" }}>
          CrumbCost privacy policy
        </h1>
        <p className={s.heroLead}>
          CrumbCost keeps your recipes and prices on your phone. It has no account, no ads and no tracking, and it
          doesn&apos;t send your data to me.
        </p>
        <p>Last updated January 1, 2027. This policy covers the CrumbCost app for Android, made by {SITE.name}.</p>

        <section>
          <h2>What the app stores</h2>
          <p>
            The app stores what you type into it: ingredients, prices, recipes, saved costs, settings, and your business
            name, contact details and logo if you add them for price quotes. All of it is saved in the app&apos;s own
            storage on your phone. I can&apos;t see it.
          </p>
        </section>

        <section>
          <h2>When data leaves your phone</h2>
          <ul>
            <li>
              <strong>When you share something.</strong> Price quotes and backup files go only to the app or person you
              choose. A customer&apos;s name is used to make the quote and isn&apos;t saved in your recipes.
            </li>
            <li>
              <strong>Android backup.</strong> If backup is turned on in your phone&apos;s settings, Android may include
              the app&apos;s data in your own Google backup. Google handles that backup, and you can turn it off in your
              phone&apos;s settings.
            </li>
            <li>
              <strong>Purchases.</strong> If you buy something in the app, Google Play handles the payment. The app only
              learns whether your Google account owns the purchase. It never sees your card details.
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
          <h2>Photos</h2>
          <p>
            The app opens your photo picker only when you add a logo. It uses the one picture you choose and saves a
            small copy of it.
          </p>
        </section>

        <section>
          <h2>Deleting your data</h2>
          <p>
            You can delete recipes and ingredients in the app. To remove everything, clear the app&apos;s storage in your
            phone&apos;s settings or uninstall it. Files you have shared, and any Google backup, stay where they are until
            you delete them there.
          </p>
        </section>

        <section>
          <h2>Children</h2>
          <p>CrumbCost is made for adults who sell food. It isn&apos;t aimed at children.</p>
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

export default CrumbCostPrivacy;
