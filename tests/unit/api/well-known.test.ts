import { describe, expect, it } from "vitest";
import { GET as getAppleAppSiteAssociation } from "@/app/.well-known/apple-app-site-association/route";
import { GET as getAndroidAssetLinks } from "@/app/.well-known/assetlinks.json/route";

// The app's IDs aren't filled in yet (lib/mobile-app/app-links.ts), so both files answer 404.
// The files' content is tested through their builders in app-links.test.ts.
describe("GET /.well-known files before the app is configured", () => {
  it("apple-app-site-association answers 404 with JSON", () => {
    const response = getAppleAppSiteAssociation();

    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).toContain("application/json");
  });

  it("assetlinks.json answers 404 with JSON", () => {
    const response = getAndroidAssetLinks();

    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).toContain("application/json");
  });
});
