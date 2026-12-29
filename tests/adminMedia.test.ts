import { describe, expect, it } from "vitest";
import { mediaFromPaths } from "@/app/lib/adminMedia";
import data from "@/data/projects.json";

describe("media in the admin form", () => {
  it("saves every real project's media back unchanged when the paths are not edited", () => {
    expect(data.projects.length).toBeGreaterThan(0);
    for (const project of data.projects) {
      const stored = project.media as Parameters<typeof mediaFromPaths>[1];
      expect(mediaFromPaths(stored.map((m) => m.src), stored, project.name)).toEqual(stored);
    }
  });

  it("keeps descriptions with their own image when the order changes, and labels only new images", () => {
    const stored = [
      { type: "image" as const, src: "/a.jpg", alt: "First" },
      { type: "image" as const, src: "/b.jpg", alt: "Second" },
    ];
    expect(mediaFromPaths(["/b.jpg", "/new.jpg", "/a.jpg"], stored, "Shop").map((m) => m.alt)).toEqual(["Second", "Shop media", "First"]);
  });

  it("keeps a video's thumbnail and description", () => {
    const stored = [{ type: "video" as const, src: "/demo.mp4", thumbnail: "/t.jpg", alt: "Demo" }];
    expect(mediaFromPaths(["/demo.mp4"], stored, "Shop")).toEqual(stored);
  });
});
