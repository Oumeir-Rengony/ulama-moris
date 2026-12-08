// The mobile app's identity, for the files that let it open this site's links (Universal Links
// on iOS, App Links on Android) and for the "Get the app" banner.
//
// None of this is secret: Apple and Google read these values from public files. Each value that
// is still null switches its feature off: the file answers 404, or the banner hides that store.

// The bundle identifier / package name in the app's app.json.
export const APP_BUNDLE_ID = "com.oumexpo.ulamamorisapp";

// From the Apple Developer account (Membership details), e.g. "QQ57RJ5UTD".
export const APPLE_TEAM_ID: string | null = null;

// The app's signing certificate, from `eas credentials -p android` ("SHA256 Fingerprint").
// Add the Play Store's app signing key here too once the app is on Google Play.
export const ANDROID_SHA256_FINGERPRINTS: string[] = [
  // EAS upload keystore (signs the development and preview builds).
  "17:B4:98:27:92:97:CA:7A:FB:D5:19:49:5F:6D:28:58:A6:55:7A:64:E6:68:3F:EF:8A:60:13:7D:97:74:97:95",
];

// Store pages. Null until the app is published there.
export const APP_STORE_URL: string | null = null;
export const PLAY_STORE_URL: string | null = null;

// The paths the app opens itself. Keep in step with the app's app.json (intentFilters
// pathPrefix) and its +native-intent.tsx, which turns /audio/<slug> into the app's player.
const APP_PATH_PATTERN = "/audio/*";

// Served at /.well-known/apple-app-site-association. Null while the team ID is unknown.
export function buildAppleAppSiteAssociation(appleTeamId: string | null): object | null {
  if (appleTeamId === null) {
    return null;
  }

  const appId = `${appleTeamId}.${APP_BUNDLE_ID}`;
  return {
    applinks: {
      details: [
        {
          appIDs: [appId],
          components: [{ "/": APP_PATH_PATTERN, comment: "Lecture pages open in the app" }],
        },
      ],
    },
  };
}

// Served at /.well-known/assetlinks.json. Null while no fingerprint is known.
export function buildAndroidAssetLinks(sha256Fingerprints: string[]): object[] | null {
  if (sha256Fingerprints.length === 0) {
    return null;
  }

  return [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: APP_BUNDLE_ID,
        sha256_cert_fingerprints: sha256Fingerprints,
      },
    },
  ];
}

export type StoreLink = {
  storeName: string;
  url: string;
};

type StoreUrls = {
  appStoreUrl: string | null;
  playStoreUrl: string | null;
};

// The store page for the visitor's phone, or null on a computer, or when the app isn't in
// that phone's store yet.
export function getStoreLinkForDevice(userAgent: string, storeUrls: StoreUrls): StoreLink | null {
  const isIPhone = /iPhone|iPod/.test(userAgent);
  if (isIPhone) {
    if (storeUrls.appStoreUrl === null) {
      return null;
    }
    return { storeName: "App Store", url: storeUrls.appStoreUrl };
  }

  const isAndroid = /Android/.test(userAgent);
  if (isAndroid) {
    if (storeUrls.playStoreUrl === null) {
      return null;
    }
    return { storeName: "Google Play", url: storeUrls.playStoreUrl };
  }

  return null;
}
