import Head from "next/head";
import { SITE } from "../lib/site";

type Props = {
  title: string;
  description: string;
  path: string; // e.g. "/" or "/portfolio"
  image?: string; // path under /public
  jsonLd?: Record<string, unknown>;
};

const Seo = ({ title, description, path, image = "/og.png", jsonLd }: Props) => {
  const url = `${SITE.url}${path === "/" ? "" : path}`;
  const imageUrl = `${SITE.url}${image}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <link rel="icon" href="/favicon.ico" />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
    </Head>
  );
};

export default Seo;
