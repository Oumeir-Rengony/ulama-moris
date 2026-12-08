import { describe, expect, it } from "vitest";
import { GET as getAppleAppSiteAssociation } from "@/app/.well-known/apple-app-site-association/route";
import { GET as getAndroidAssetLinks } from "@/app/.well-known/assetlinks.json/route";

// The files' content is tested through their builders in app-links.test.ts.
describe("GET /.well-known files", () => {
  it("apple-app-site-association answers 404 with JSON until the Apple team ID is known", () => {
    const response = getAppleAppSiteAssociation();

    expect(response.status).toBe(404);
    expect(response.headers.get("content-type")).toContain("application/json");
  });

  it("assetlinks.json names the app's package and signing fingerprint", async () => {
    const response = getAndroidAssetLinks();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");
    const assetLinks = await response.json();
    expect(assetLinks[0].target.package_name).toBe("com.oumexpo.ulamamorisapp");
    expect(assetLinks[0].target.sha256_cert_fingerprints).toHaveLength(1);
  });
});
