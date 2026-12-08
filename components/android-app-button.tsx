import { Smartphone } from "lucide-react"

// A second button next to "Start Listening" in the home page hero, linking to Google Play.
// The home page renders it only once the app is on Google Play (PLAY_STORE_URL).
export function AndroidAppButton({ playStoreUrl }: { playStoreUrl: string }) {
  return (
    <a
      href={playStoreUrl}
      className="flex w-full items-center justify-center gap-2 rounded-full border border-primary/40 bg-card px-8 py-3 text-sm font-medium text-primary transition-colors hover:border-primary hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:w-auto"
    >
      <Smartphone className="size-4" aria-hidden="true" />
      Get the Android app
    </a>
  )
}
