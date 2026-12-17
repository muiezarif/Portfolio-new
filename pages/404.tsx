import Link from "next/link";
import Layout from "../components/Layout";
import Seo from "../components/Seo";
import s from "../styles/site.module.css";

const NotFound = () => (
  <Layout>
    <Seo title="Page not found – Muiez Arif" description="This page doesn't exist." path="/404" />
    <header className={`${s.wrap} ${s.pageHead}`} style={{ paddingBottom: "6rem" }}>
      <h1>This page doesn&apos;t exist</h1>
      <p>The link may be old or mistyped.</p>
      <Link href="/" className={s.buttonGhost}>
        Go to the home page
      </Link>
    </header>
  </Layout>
);

export default NotFound;
