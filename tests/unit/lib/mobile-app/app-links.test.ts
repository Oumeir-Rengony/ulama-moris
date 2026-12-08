import { describe, expect, it } from "vitest";
import {
  APP_BUNDLE_ID,
  buildAndroidAssetLinks,
  buildAppleAppSiteAssociation,
  getStoreLinkForDevice,
} from "@/lib/mobile-app/app-links";

const IPHONE_USER_AGENT =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const ANDROID_USER_AGENT =
  "Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36";
const DESKTOP_USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

const BOTH_STORES = {
  appStoreUrl: "https://apps.apple.com/app/id123",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.oumexpo.ulamamorisapp",
};

describe("buildAppleAppSiteAssociation", () => {
  it("is null until the team ID is known", () => {
    expect(buildAppleAppSiteAssociation(null)).toBeNull();
  });

  it("lets the app open lecture pages only", () => {
    expect(buildAppleAppSiteAssociation("TEAM123")).toEqual({
      applinks: {
        details: [
          {
            appIDs: [`TEAM123.${APP_BUNDLE_ID}`],
            components: [{ "/": "/audio/*", comment: "Lecture pages open in the app" }],
          },
        ],
      },
    });
  });
});

describe("buildAndroidAssetLinks", () => {
  it("is null until a fingerprint is known", () => {
    expect(buildAndroidAssetLinks([])).toBeNull();
  });

  it("names the app's package and fingerprints", () => {
    expect(buildAndroidAssetLinks(["AB:CD"])).toEqual([
      {
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: APP_BUNDLE_ID,
          sha256_cert_fingerprints: ["AB:CD"],
        },
      },
    ]);
  });
});

describe("getStoreLinkForDevice", () => {
  it("offers the App Store on an iPhone", () => {
    expect(getStoreLinkForDevice(IPHONE_USER_AGENT, BOTH_STORES)).toEqual({
      storeName: "App Store",
      url: BOTH_STORES.appStoreUrl,
    });
  });

  it("offers Google Play on Android", () => {
    expect(getStoreLinkForDevice(ANDROID_USER_AGENT, BOTH_STORES)).toEqual({
      storeName: "Google Play",
      url: BOTH_STORES.playStoreUrl,
    });
  });

  it("offers nothing on a computer", () => {
    expect(getStoreLinkForDevice(DESKTOP_USER_AGENT, BOTH_STORES)).toBeNull();
  });

  it("offers nothing while the app isn't in that phone's store", () => {
    const noStores = { appStoreUrl: null, playStoreUrl: null };
    expect(getStoreLinkForDevice(IPHONE_USER_AGENT, noStores)).toBeNull();
    expect(getStoreLinkForDevice(ANDROID_USER_AGENT, noStores)).toBeNull();
  });
});
