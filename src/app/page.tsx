import { PortfolioShell } from "@/components/portfolio/portfolio-shell";
import { AVATAR_URL } from "@/lib/portfolio-data";
import { GITHUB_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Regie Adhia Rozabbissalam",
  alternateName: SITE_NAME,
  url: SITE_URL,
  image: new URL(AVATAR_URL, SITE_URL).toString(),
  description: SITE_DESCRIPTION,
  jobTitle: "Web Developer",
  worksFor: {
    "@type": "Organization",
    name: "EgyAdya Studio",
  },
  sameAs: [GITHUB_URL],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escaping "<" keeps the payload from closing the script tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioShell />
    </>
  );
}
