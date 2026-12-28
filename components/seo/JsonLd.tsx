import {
  SITE_ALTERNATE_NAMES,
  SITE_DEFINITION,
  SITE_GITHUB_URL,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site-config";
import { TOOLS, type ToolDefinition, type ToolFaq, type ToolStep } from "@/lib/tools";

export function ToolJsonLd({
  tool,
  overridePath,
  overrideName,
  overrideDescription,
  overrideFaqs,
  overrideSteps,
  overrideHighlights,
  overrideHowToTitle,
}: {
  tool: ToolDefinition;
  overridePath?: string;
  overrideName?: string;
  overrideDescription?: string;
  overrideFaqs?: ToolFaq[];
  overrideSteps?: ToolStep[];
  overrideHighlights?: string[];
  overrideHowToTitle?: string;
}) {
  const path = overridePath ?? tool.href;
  const url = `${SITE_URL}${path}`;
  const displayName = overrideName ?? `${tool.name} — ${SITE_NAME}`;

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: displayName,
    url,
    description: overrideDescription ?? tool.metaDescription,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (Web Browser)",
    browserRequirements: "Requires JavaScript and modern HTML5 APIs.",
    isAccessibleForFree: true,
    inLanguage: "en-IN",
    image: `${SITE_URL}/opengraph-image`,
    featureList: overrideHighlights ?? tool.highlights,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
    },
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: overrideHowToTitle ?? tool.howToTitle,
    description: overrideDescription ?? tool.metaDescription,
    totalTime: "PT1M",
    tool: [
      {
        "@type": "HowToTool",
        name: "Modern Web Browser (Chrome, Safari, Edge, or Firefox)",
      },
    ],
    step: (overrideSteps ?? tool.howToSteps).map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.title,
      text: step.description,
      url: `${url}#step-${i + 1}`,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (overrideFaqs ?? tool.faqs).map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: overrideName ?? tool.name,
        item: url,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAMES,
  url: SITE_URL,
  description: SITE_DEFINITION,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAMES,
  url: SITE_URL,
  description: SITE_DEFINITION,
  email: CONTACT_EMAIL,
  foundingDate: "2026-12",
  logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.svg` },
  image: `${SITE_URL}/opengraph-image`,
  sameAs: [SITE_GITHUB_URL],
  knowsAbout: [
    "PDF editing",
    "PDF compression",
    "PDF conversion",
    "Video compression",
    "Image resizing for exam forms",
    "QR code generation",
    "GST invoicing",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: CONTACT_EMAIL,
    contactType: "customer support",
    availableLanguage: ["en"],
  },
};

/** WebSite + Organization entity schema, reused on the About page so the
 * entity description is identical wherever it is declared. */
export function SiteEntityJsonLd() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
    </>
  );
}

export function HomeFaqJsonLd({ faqs }: { faqs: ToolFaq[] }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };


  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Free Browser-Based Utilities by iLoveSmallPDF",
    itemListElement: TOOLS.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.name,
      url: `${SITE_URL}${tool.href}`,
      description: tool.tagline,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
