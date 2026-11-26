import test from "node:test";
import assert from "node:assert/strict";
import { FEATURED_NEWS_STORY } from "../constants/newsData.js";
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

test("featured news story includes all 4 supplied photos and matches cover image", () => {
  assert.equal(FEATURED_NEWS_STORY.gallery.length, 4);
  const sources = FEATURED_NEWS_STORY.gallery.map((item) => item.src);
  assert.equal(new Set(sources).size, 4);
  assert.ok(sources.includes(FEATURED_NEWS_STORY.coverImage.src));
});

test("featured news story contains no public GPS coordinates or map stamp strings", () => {
  const fields = [
    FEATURED_NEWS_STORY.headline,
    FEATURED_NEWS_STORY.date,
    FEATURED_NEWS_STORY.location,
    FEATURED_NEWS_STORY.topic,
    FEATURED_NEWS_STORY.summary,
    FEATURED_NEWS_STORY.coverImage.alt,
    ...FEATURED_NEWS_STORY.gallery.flatMap((photo) => [photo.alt, photo.caption, photo.src]),
  ];

  for (const text of fields) {
    assert.equal(hasGpsCoordinatesText(text), false);
  }
  assert.equal(hasGpsCoordinatesText("Lat 22.985626° Long 73.342195°"), true);
});
