import { ANDROID_SHA256_FINGERPRINTS, buildAndroidAssetLinks } from "@/lib/mobile-app/app-links"

// Tells Android which app may open this site's links (App Links). Android fetches it from this
// exact path and requires it to be JSON.
export function GET(): Response {
  const assetLinks = buildAndroidAssetLinks(ANDROID_SHA256_FINGERPRINTS)
  if (assetLinks === null) {
    return Response.json({ error: "Not configured" }, { status: 404 })
  }
  return Response.json(assetLinks)
}
