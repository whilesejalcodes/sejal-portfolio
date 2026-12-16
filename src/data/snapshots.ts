import imageNames from "./snapshotImages.json";

export const snapshots = imageNames.map((filename, index) => ({
  id: index + 1,
  src: `${import.meta.env.BASE_URL}images/snapshots/${filename}`,
  alt: `Snapshot ${index + 1}`,
}));
