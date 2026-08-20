import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

const SITE_HOME = "/site/index.html";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Crosswind Management Services LLP | Recruitment, Staffing & E-Publishing" },
      {
        name: "description",
        content:
          "Crosswind Management Services LLP is a technology-enabled partner for recruitment, staffing, digitalization and e-publishing services.",
      },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Crosswind Management Services LLP" },
      {
        property: "og:description",
        content:
          "Recruitment, staffing, digitalization and e-publishing services that build stronger teams and better content.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Crosswind Management Services LLP" },
      {
        name: "twitter:description",
        content:
          "Recruitment, staffing, digitalization and e-publishing services that build stronger teams and better content.",
      },
    ],
    links: [{ rel: "canonical", href: SITE_HOME }],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    window.location.replace(SITE_HOME);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground">
      <p>
        Loading <a href={SITE_HOME}>Crosswind Management Services</a>&hellip;
      </p>
    </div>
  );
}
