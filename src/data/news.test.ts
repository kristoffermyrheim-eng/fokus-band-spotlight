import { describe, expect, it } from "vitest";
import { getNewsArticleBySlug } from "./news";
import audienceImage from "../assets/takk-forjulskonsert-publikum.jpg.asset.json";

describe("news images on GitHub Pages", () => {
  it("loads the audience image from its asset host, not the GitHub Pages origin", () => {
    const article = getNewsArticleBySlug("takk-for-forjulskonserten");
    expect(article).toBeDefined();
    const image = new URL(article?.coverImageUrl ?? "", "https://www.storbandetfokus.no");
    expect(image.origin).toBe("https://fokus-band-spotlight.lovable.app");
    expect(image.pathname).toBe(audienceImage.url);
    expect(article?.ogImageUrl).toBe(image.href);
  });
});