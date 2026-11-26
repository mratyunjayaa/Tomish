import test from "node:test";
import assert from "node:assert/strict";
import { NEWS_STORIES, FEATURED_NEWS_STORY } from "../constants/newsData.js";
import {
  getNextPhotoIndex,
  getPrevPhotoIndex,
  hasGpsCoordinatesText,
} from "./newsGallery.js";

test("gallery navigation wraps forward and backward across 4 photos", () => {
  assert.equal(getNextPhotoIndex(0, 4), 1);
  assert.equal(getNextPhotoIndex(3, 4), 0);
  assert.equal(getPrevPhotoIndex(0, 4), 3);
  assert.equal(getPrevPhotoIndex(2, 4), 1);
  assert.equal(getNextPhotoIndex(0, 0), 0);
});

test("featured Mahisagar and Surendranagar stories include all supplied photos and valid cover images", () => {
  assert.equal(NEWS_STORIES.length, 2);
  assert.equal(FEATURED_NEWS_STORY.gallery.length, 4);
  assert.equal(NEWS_STORIES[1].location, "JNV Surendranagar");
  assert.equal(NEWS_STORIES[1].date, "23 February 2026");
  assert.equal(NEWS_STORIES[1].gallery.length, 3);

  for (const story of NEWS_STORIES) {
    const sources = story.gallery.map((item) => item.src);
    assert.equal(new Set(sources).size, story.gallery.length);
    assert.ok(sources.includes(story.coverImage.src));
  }
});

test("news stories contain no public GPS coordinates or map stamp strings", () => {
  for (const story of NEWS_STORIES) {
    const fields = [
      story.headline,
      story.date,
      story.location,
      story.topic,
      story.summary,
      ...(story.details || []),
      story.coverImage.alt,
      ...story.gallery.flatMap((photo) => [photo.alt, photo.caption, photo.src]),
    ];

    for (const text of fields) {
      assert.equal(hasGpsCoordinatesText(text), false);
    }
  }
  assert.equal(hasGpsCoordinatesText("Lat 23.010673° Long 71.508404°"), true);
});
