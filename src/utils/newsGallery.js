export function getNextPhotoIndex(currentIndex, total) {
  if (!Number.isInteger(total) || total <= 0) return 0;
  if (!Number.isInteger(currentIndex) || currentIndex < 0) return 0;
  return (currentIndex + 1) % total;
}

export function getPrevPhotoIndex(currentIndex, total) {
  if (!Number.isInteger(total) || total <= 0) return 0;
  if (!Number.isInteger(currentIndex) || currentIndex < 0) return 0;
  return (currentIndex - 1 + total) % total;
}

export function hasGpsCoordinatesText(value) {
  if (typeof value !== "string") return false;
  return /\bLat\b|\bLong\b|GPS Map Camera|\d{1,3}\.\d{4,}\s*°/i.test(value);
}
