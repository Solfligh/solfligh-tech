import type { MediaItem } from "@/app/components/ProjectMediaCarousel";

/**
 * Turns the admin form's media box (one path per line) into media items.
 *
 * The box only holds paths, but a stored item also has a description and
 * sometimes a thumbnail. Saving replaces every item, so a path that was already
 * stored must carry the rest of its item through or it is lost.
 */
export function mediaFromPaths(paths: string[], stored: MediaItem[], label: string): MediaItem[] {
  return paths.map((src) => {
    const known = stored.find((m) => m.src === src);
    if (/\.(mp4|webm|mov)$/i.test(src)) return { ...known, type: "video", src };
    return { ...known, type: "image", src, alt: known?.alt || `${label} media` };
  });
}
