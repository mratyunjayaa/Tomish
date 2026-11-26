import React, { useState, memo } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  MapPin,
  Tag,
  ArrowRight,
  Images,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import SEO from "../components/common/SEO";
import Breadcrumbs from "../components/common/Breadcrumbs";
import CtaBanner from "../components/common/CtaBanner";
import { NEWS_STORIES } from "../constants/newsData";

const newsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://tomish.in/",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "News & Updates",
          "item": "https://tomish.in/news",
        },
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://tomish.in/#organization",
      "name": "TOMISH",
      "url": "https://tomish.in",
      "logo": "https://tomish.in/favicon.svg",
      "email": "info@tomish.in",
      "telephone": "+91-9478070741",
      "sameAs": ["https://www.instagram.com/tomish.in"],
    },
    ...NEWS_STORIES.map((story) => ({
      "@type": "NewsArticle",
      "headline": story.headline,
      "datePublished": story.isoDate,
      "description": story.summary,
      "image": `https://tomish.in${story.coverImage.src}`,
      "url": `https://tomish.in/news#${story.id}`,
      "publisher": {
        "@type": "EducationalOrganization",
        "name": "TOMISH",
        "url": "https://tomish.in",
      },
      "locationCreated": {
        "@type": "Place",
        "name": story.location,
      },
    })),
  ],
};

function StoryMetaRow({ story }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-600">
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-tint border border-secondary/70 text-primary font-semibold text-xs">
        <Tag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{story.topic}</span>
      </span>

      <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
        <Calendar className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
        <time dateTime={story.isoDate}>{story.date}</time>
      </span>

      <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
        <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
        <span>{story.location}</span>
      </span>
    </div>
  );
}

function getCoverAspectClass(aspect) {
  if (aspect === "coverSquare") {
    return "aspect-[4/3] object-cover object-[50%_75%]";
  }
  return "aspect-[16/9] object-cover object-center";
}

function getGalleryAspectClass(aspect) {
  if (aspect === "wide") return "aspect-[16/9]";
  if (aspect === "portrait") return "aspect-[3/4]";
  return "aspect-square";
}

function HomeNewsPreview() {
  return (
    <section
      id="news"
      aria-labelledby="home-news-heading"
      className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white font-sans border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              News &amp; Campus Updates
            </p>
            <h2
              id="home-news-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold tracking-tight text-navy"
            >
              Latest Training Highlights
            </h2>
          </div>

          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md self-start sm:self-auto"
          >
            <span>View All Campus News</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {NEWS_STORIES.map((story) => (
            <article
              key={story.id}
              className="rounded-xl bg-slate-50 border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="p-4 sm:p-5 pb-0">
                  <Link
                    to={`/news#${story.id}`}
                    className="block rounded-lg overflow-hidden border border-slate-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={story.coverImage.src}
                        alt={story.coverImage.alt}
                        className={`w-full h-full object-cover ${
                          story.coverImage.aspect === "coverSquare"
                            ? "object-[50%_75%]"
                            : "object-center"
                        }`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </Link>
                </div>

                <div className="p-5 sm:p-6 space-y-3.5">
                  <StoryMetaRow story={story} />

                  <h3 className="text-lg sm:text-xl font-serif font-bold text-navy leading-snug">
                    <Link
                      to={`/news#${story.id}`}
                      className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:underline"
                    >
                      {story.headline}
                    </Link>
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {story.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-6 pt-1">
                <Link
                  to={`/news#${story.id}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <Images className="w-4 h-4" aria-hidden="true" />
                  <span>Read Story &amp; Browse Photos</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsPage({ isHomePreview = false }) {
  const [openGalleries, setOpenGalleries] = useState({});

  const toggleGallery = (storyId) => {
    setOpenGalleries((prev) => ({
      ...prev,
      [storyId]: !prev[storyId],
    }));
  };

  if (isHomePreview) {
    return <HomeNewsPreview />;
  }

  return (
    <>
      <SEO
        title="TOMISH News | School STEM, AI & Robotics Updates"
        description="Read TOMISH news about school programs, STEM training, robotics activities, lab projects and student learning initiatives."
        canonicalPath="/news"
        schema={newsSchema}
      />

      <div className="w-full font-sans bg-slate-50 text-slate-800">
        {/* Page Header */}
        <section
          aria-labelledby="news-page-heading"
          className="w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto space-y-4">
            <Breadcrumbs
              items={[
                { label: "Home", path: "/" },
                { label: "News & Updates" },
              ]}
            />
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              News &amp; Campus Updates
            </p>
            <h1
              id="news-page-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy tracking-tight leading-[1.15]"
            >
              TOMISH School Training Updates
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Verified program updates and classroom highlights from TOMISH automation, robotics, AI, and STEM training sessions.
            </p>
          </div>
        </section>

        {/* Campus News Stories */}
        <section
          aria-label="Campus Training Stories"
          className="w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto space-y-12">
            {NEWS_STORIES.map((story) => {
              const isGalleryOpen = Boolean(openGalleries[story.id]);
              const photos = story.gallery;
              const galleryId = `story-gallery-${story.id}`;

              return (
                <div key={story.id} id={story.id} className="space-y-8 scroll-mt-24">
                  <article className="rounded-xl bg-slate-50 border border-slate-200 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-start">
                    <div className="lg:col-span-5 p-4 sm:p-6">
                      <div className="rounded-lg overflow-hidden border border-slate-200 bg-white">
                        <div className="w-full overflow-hidden">
                          <img
                            src={story.coverImage.src}
                            alt={story.coverImage.alt}
                            className={`w-full ${getCoverAspectClass(
                              story.coverImage.aspect
                            )}`}
                            loading="eager"
                            decoding="async"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-7 p-6 sm:p-8 lg:pl-2 space-y-4">
                      <StoryMetaRow story={story} />

                      <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy tracking-tight leading-snug">
                        {story.headline}
                      </h2>

                      <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                        {story.summary}
                      </p>

                      {story.details && story.details.length > 0 && (
                        <div className="space-y-3 pt-1">
                          {story.details.map((paragraph, idx) => (
                            <p
                              key={idx}
                              className="text-sm text-slate-600 leading-relaxed"
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      )}

                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                        <button
                          type="button"
                          aria-expanded={isGalleryOpen}
                          aria-controls={galleryId}
                          onClick={() => toggleGallery(story.id)}
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                        >
                          <Images className="w-4 h-4" aria-hidden="true" />
                          <span>
                            {isGalleryOpen
                              ? "Hide Training Photos"
                              : `Browse All Photos (${photos.length})`}
                          </span>
                          {isGalleryOpen ? (
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          )}
                        </button>

                        <Link
                          to="/contact"
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-navy text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                        >
                          <span>Book a School Demo</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>

                  {/* Story Photo Gallery (revealed only when Browse All Photos is clicked) */}
                  {isGalleryOpen && (
                    <div
                      id={galleryId}
                      className="space-y-6 rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                            {story.location} · {story.date}
                          </p>
                          <h3 className="text-xl sm:text-2xl font-serif font-bold text-navy mt-1">
                            Training Photo Gallery
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600">
                          Showing all {photos.length} photos from {story.location}.
                        </p>
                      </div>

                      <div
                        className={`grid grid-cols-1 gap-5 sm:gap-6 items-start ${
                          photos.length === 3
                            ? "md:grid-cols-3"
                            : "md:grid-cols-2"
                        }`}
                      >
                        {photos.map((photo) => (
                          <figure
                            key={photo.id}
                            className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col"
                          >
                            <div
                              className={`w-full overflow-hidden bg-slate-100 ${getGalleryAspectClass(
                                photo.aspect
                              )}`}
                            >
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                className="w-full h-full object-cover object-center"
                                loading="lazy"
                                decoding="async"
                              />
                            </div>

                            <figcaption className="p-4 text-xs sm:text-sm text-slate-700 leading-relaxed bg-white border-t border-slate-200">
                              {photo.caption}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <CtaBanner />
      </div>
    </>
  );
}

export default memo(NewsPage);
