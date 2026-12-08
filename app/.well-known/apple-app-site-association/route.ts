import { APPLE_TEAM_ID, buildAppleAppSiteAssociation } from "@/lib/mobile-app/app-links"

// Tells iOS which of this site's links the mobile app may open. iOS fetches it from this exact
// path on www.ulama-moris.org (the bare domain redirects, and iOS never follows a redirect here).
// It has no file extension, so it is a route handler to make sure it is sent as JSON.
export function GET(): Response {
  const association = buildAppleAppSiteAssociation(APPLE_TEAM_ID)
  if (association === null) {
    return Response.json({ error: "Not configured" }, { status: 404 })
  }
  return Response.json(association)
}
