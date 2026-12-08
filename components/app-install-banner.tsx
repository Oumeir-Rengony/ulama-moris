"use client"

import { Smartphone, X } from "lucide-react"
import { useEffect, useState } from "react"
import { APP_STORE_URL, PLAY_STORE_URL, getStoreLinkForDevice, type StoreLink } from "@/lib/mobile-app/app-links"

// Shown on a lecture page opened on a phone. Someone who reaches this page from a shared link on
// a phone usually doesn't have the app (with the app installed, the link opens the app instead),
// so it offers the store and says to open the link again afterwards.
export function AppInstallBanner() {
  const [storeLink, setStoreLink] = useState<StoreLink | null>(null)
  const [isDismissed, setIsDismissed] = useState(false)

  // The user agent is only known in the browser. Reading it after mounting keeps the page the
  // same for every visitor, so it stays cacheable.
  useEffect(() => {
    const storeUrls = { appStoreUrl: APP_STORE_URL, playStoreUrl: PLAY_STORE_URL }
    setStoreLink(getStoreLinkForDevice(navigator.userAgent, storeUrls))
  }, [])

  if (storeLink === null || isDismissed) {
    return null
  }

  return (
    <aside
      aria-label="Get the Ulama Moris app"
      className="mb-6 flex items-start gap-3 rounded-xl border border-primary/25 bg-secondary/60 p-4"
    >
      <Smartphone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-foreground">Listen in the Ulama Moris app</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Install the app, then open the link you were sent again: it will open this lecture in the app.
        </p>
        <a
          href={storeLink.url}
          className="mt-3 inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Get it on {storeLink.storeName}
        </a>
      </div>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => setIsDismissed(true)}
        className="rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </aside>
  )
}
