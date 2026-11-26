import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

const BASE_URL = "https://tomish.in";
const DEFAULT_IMAGE = "https://tomish.in/og-image.svg";
const SITE_NAME = "TOMISH";

export default function SEO({
  title = "TOMISH | STEM, Coding, AI & Robotics Education for Schools",
  description = "TOMISH supports schools with hands-on STEM, coding, AI, robotics and IoT learning through curriculum, teacher training and lab programs.",
  canonicalPath,
  ogType = "website",
  ogImage = DEFAULT_IMAGE,
  schema,
  noIndex = false,
}) {
  const location = useLocation();

  useEffect(() => {
    // 1. Title
    document.title = title;

    // Helper to create or update meta/link tags
    const setMetaTag = (attrName, attrValue, content) => {
      let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content || "");
    };

    const setLinkTag = (rel, href) => {
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement("link");
        element.setAttribute("rel", rel);
        document.head.appendChild(element);
      }
      element.setAttribute("href", href);
    };

    // 2. Canonical URL (always clean production domain + path)
    const currentPath = canonicalPath || location.pathname || "/";
    const normalizedPath = currentPath === "/" ? "" : currentPath.replace(/\/+$/, "");
    const canonicalUrl = `${BASE_URL}${normalizedPath || "/"}`;
    setLinkTag("canonical", canonicalUrl);

    // 3. Primary Meta Tags
    setMetaTag("name", "title", title);
    setMetaTag("name", "description", description);
    setMetaTag("name", "robots", noIndex ? "noindex, nofollow" : "index, follow");

    // 4. Open Graph Tags
    setMetaTag("property", "og:type", ogType);
    setMetaTag("property", "og:site_name", SITE_NAME);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:image", ogImage);

    // 5. Twitter Card Tags
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:url", canonicalUrl);
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", ogImage);

    // 6. JSON-LD Schema
    const scriptId = "seo-jsonld-schema";
    let scriptTag = document.getElementById(scriptId);
    if (schema) {
      if (!scriptTag) {
        scriptTag = document.createElement("script");
        scriptTag.id = scriptId;
        scriptTag.type = "application/ld+json";
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(schema);
    } else if (scriptTag) {
      scriptTag.remove();
    }
  }, [title, description, canonicalPath, location.pathname, ogType, ogImage, schema, noIndex]);

  return null;
}
