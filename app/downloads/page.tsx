import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Link2, Lock, RotateCcw, Smartphone } from "lucide-react"
import { AppPhoneDrawing } from "@/components/app-phone-drawing"
import { JsonLdScript } from "@/components/json-ld-script"
import { createAndroidAppJsonLd } from "@/lib/json-ld"
import { PLAY_STORE_URL } from "@/lib/mobile-app/app-links"

const title = "Download the Ulama Moris app for Android | Ulama Moris"
const description =
  "Get the Ulama Moris app on Google Play and listen to Islamic lectures (bayaans) from the ulama of Mauritius on your Android phone, even with the screen locked. The iPhone (iOS) app is not available yet."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/downloads" },
  openGraph: {
    title,
    description,
    url: "/downloads",
    // Setting openGraph here replaces the layout's, so the logo image has to be repeated.
    images: {
      url: "/logo.webp",
      alt: "Ulama Moris",
      width: 541,
      height: 541,
    },
  },
}

const APP_FEATURES = [
  { icon: Lock, text: "Keeps playing with your screen locked" },
  { icon: RotateCcw, text: "Picks up where you stopped" },
  { icon: Link2, text: "Opens lecture links people share with you" },
]

export default function DownloadsPage() {
  // The page only exists once the app is on Google Play.
  if (PLAY_STORE_URL === null) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <JsonLdScript data={createAndroidAppJsonLd(PLAY_STORE_URL)} />

      <main>
        <section className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-16">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div className="max-w-2xl text-center lg:text-left">
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                The Ulama Moris app for Android
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground lg:mx-0">
                Listen to Islamic lectures from the ulama of Mauritius on your Android phone. The app
                has every bayaan on ulama-moris.org, from local lectures to guest speakers and the
                Islahi Majlis.
              </p>

              <ul className="mx-auto mt-8 flex max-w-xl flex-col gap-3 text-left text-foreground lg:mx-0">
                {APP_FEATURES.map((feature) => (
                  <li key={feature.text} className="flex items-center gap-3">
                    <feature.icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    {feature.text}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
                <a
                  href={PLAY_STORE_URL}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:w-auto"
                >
                  <Smartphone className="size-4" aria-hidden="true" />
                  Get it on Google Play
                </a>
              </div>

              <section
                aria-labelledby="ios-heading"
                className="mx-auto mt-10 max-w-xl rounded-2xl border border-border bg-secondary/50 p-5 text-left lg:mx-0"
              >
                <h2 id="ios-heading" className="font-semibold text-foreground">
                  Not on iPhone yet
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  The app is not available for iPhone or iPad (iOS) yet. Until it is, you can listen
                  to every lecture{" "}
                  <Link href="/" prefetch={false} className="font-medium text-primary underline-offset-4 hover:underline">
                    here on the website
                  </Link>
                  .
                </p>
              </section>
            </div>

            <AppPhoneDrawing className="mx-auto w-56 sm:w-64 lg:mx-0 lg:w-72 lg:rotate-3" />
          </div>
        </section>
      </main>
    </div>
  )
}
