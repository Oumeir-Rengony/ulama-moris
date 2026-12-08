import Link from "next/link"
import { Header } from "@/components/header"
import { AudioDetailPlayer } from "@/components/audio-player"
import {
  User,
  MapPin,
  Calendar,
  CalendarDays,
  ArrowLeft,
  ArrowRight,
  Tags,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { arrayify, cleanDescription, toTitleCase } from "@/lib/utils"
import { getBayaanBySlug, getBayaanSlug, getRelatedBayaans } from "@/services/bayaans/bayaan.service"
import dayjs from "dayjs"
import CONFIG from "@/config/config.json";
import { Suspense } from "react"
import type { Metadata, ResolvingMetadata } from "next"
import { AudioProvider } from "@/contexts/audio-context"
import { getBayaanEvent, getEventPath } from "@/lib/events"
import { createAudioJsonLd, createBreadcrumbJsonLd, getAudioBreadcrumbSteps } from "@/lib/json-ld"
import { JsonLdScript } from "@/components/json-ld-script"
import { RelatedLectureListSkeleton } from "@/components/skeletons/related-lecture-skeleton"
import { AppInstallBanner } from "@/components/app-install-banner"

// Return a list of `params` to populate the [slug] dynamic segment
// export async function generateStaticParams() {
//   const audioList = await getBayaanSlug();

//   return audioList?.items?.map((audio:any) => ({
//     slug: audio?.slug,
//   }))
// }

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {

  const { slug } = await params;

  const { data } = await getBayaanBySlug({ slug });

  const openGraph = (await parent).openGraph || {};

  return {
    title: data?.metaTitle || '',
    description: data?.metaDescription || '',
    authors: data?.author || '',
    openGraph: {
      ...openGraph,
      title: data?.metaTitle || '',
      description: data?.metaDescription || '',
      url: `https://ulama-moris.org/audio/${slug}`,
      audio: {
        url: data?.audio?.url || ''
      },
    },
    alternates: {
      canonical: `https://ulama-moris.org/audio/${slug}`
    }
  }
}


async function RelatedLectureSection({
  relatedLecturesPromise
}: {
  relatedLecturesPromise: Promise<any[]>
}) {
  const relatedLectures = await relatedLecturesPromise;

  return (
    <>
      {relatedLectures.map((item: any) => (
        <RelatedLectureCard key={item?.sys?.id} item={item} slug={item?.slug} />
      ))}
    </>
  )
}

function RelatedLectureCard({
  item,
  slug
}: {
  item: any;
  slug: string
}) {

  return (
    <Link href={`/audio/${slug}`} prefetch={false}>
      <article className="h-full group rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
        <h4 className="mb-2 font-semibold text-foreground transition-colors group-hover:text-primary line-clamp-2">
          {item.title}
        </h4>
        <div className="mt-auto space-y-1.5 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <User className="h-3.5 w-3.5 text-primary" />
            <span>{item.author}</span>
          </div>
          {/* {item.masjid?.title && (
              <a href={item?.masjid?.geoLink || "#"} className="flex items-center gap-2 text-sm text-muted-foreground pointer-events-none">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span>{toTitleCase(item?.masjid?.title)}</span>
              </a>
            )} */}
          {item.masjid?.title && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-primary" />
              <span>{toTitleCase(item?.masjid?.title)}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-primary" />
            <span>{dayjs(item?.date).format(CONFIG.bayaan.displayFormat)}</span>
          </div>
        </div>
      </article>
    </Link>
  )
}

export default async function AudioDetailPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const slug = (await params).slug;

  const { data, total } = await getBayaanBySlug({
    slug: slug
  });

  const event = getBayaanEvent(data)

  const relatedLecturesPromise = getRelatedBayaans({
    currentSlug: slug,
    eventBayaanIds: event?.bayaanIds,
    date: data?.date,
    category: data?.category,
    totalBayaans: total
  })

  const audioDescription = cleanDescription(data?.description);
  const categories = arrayify(data?.category);


  if (!data) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h1 className="mb-4 text-2xl font-bold text-foreground">Audio Not Found</h1>
          <p className="mb-8 text-muted-foreground">
            The audio lecture you&apos;re looking for could not be found.
          </p>
          <Link href="/" prefetch={false}>
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </main>
      </div>
    )
  }


  return (
    <div className="min-h-screen bg-background">
      <JsonLdScript data={createAudioJsonLd(data)} />
      <JsonLdScript data={createBreadcrumbJsonLd(getAudioBreadcrumbSteps(data))} />

      <main className="mx-auto max-w-4xl px-4 py-8">
        <AppInstallBanner />

        {/* Back Button */}
        <Link
          prefetch={false}
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all lectures
        </Link>

        {/* Header Section */}
        <header className="mb-8">
          {event && (
            <Link
              href={getEventPath(event.slug)}
              prefetch={false}
              className="group/event mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-primary/25 bg-secondary/60 px-3 py-2 text-sm font-medium text-primary transition-colors hover:border-primary/50 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:gap-2.5 sm:px-4"
            >
              <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
              <span className="min-w-0 break-words">
                Part of event: <span className="font-semibold">{event.title}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover/event:translate-x-1 motion-safe:group-focus-visible/event:translate-x-1" aria-hidden="true" />
            </Link>
          )}

          <h1 className="mb-4 text-3xl font-bold leading-tight text-foreground md:text-4xl text-balance">
            {data?.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              <time>{dayjs(data?.date).format(CONFIG.bayaan.displayFormat)}</time>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              <span className="font-medium text-foreground">{data?.author}</span>
            </div>
            {data?.masjid?.title && (
              <a href={data?.masjid?.geoLink || "#"} className="flex items-center gap-2 text-sm text-muted-foreground pointer-events-none">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span>{toTitleCase(data?.masjid?.title)}</span>
              </a>
            )}
          </div>
        </header>

        <div className="mb-10 sm:mb-12">
          <AudioProvider>
            <AudioDetailPlayer 
              id={data?.sys?.id} 
              audioSrc={data?.audio?.url}
              downloadSrc={`/api/download?url=${data?.audio?.url}?t=${data?.audio?.sys?.publishedAt}&tag=audio:${data.audio?.sys?.id}`} 
              duration={data?.duration} 
              title={data?.title}
            />
          </AudioProvider>
        </div>

        {categories.length > 0 && (
          <section aria-labelledby="relevant-topics" className="mb-12 border-y border-border py-3 sm:mb-16">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <h2 id="relevant-topics" className="flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <Tags className="size-4 shrink-0 text-primary" aria-hidden="true" />
                Relevant tags
              </h2>
              <div className="flex min-w-0 flex-wrap gap-2">
                {categories.map((category, index) => (
                  <Badge key={`${category}-${index}`} variant="outline" className="max-w-full rounded-full whitespace-normal px-3 py-1.5 text-sm">
                    <span className="min-w-0 break-words">{category}</span>
                  </Badge>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* About Section */}
        {
          audioDescription &&
          <section className="mb-10">
            <h2 className="mb-4 text-xl font-semibold text-foreground">About this episode</h2>
            <div className="leading-relaxed text-muted-foreground" dangerouslySetInnerHTML={{ __html: audioDescription }} />
          </section>
        }

        {/* More Lectures Section */}
        <section className="mb-10">
          <h2 className="mb-6 text-xl font-semibold text-foreground">More Lectures</h2>
          <div className="grid gap-4 sm:grid-cols-2 auto-rows-fr">
            <Suspense fallback={<RelatedLectureListSkeleton />}>
              <RelatedLectureSection relatedLecturesPromise={relatedLecturesPromise} />
            </Suspense>
          </div>
        </section>

        {/* Related Fatwas Section */}
        {/* <section className="rounded-xl border border-border bg-secondary/30 p-6">
          <h2 className="mb-3 text-xl font-semibold text-foreground">Related Fatwas</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            You can find more fatwas on mufti.mu (Darul Iftaa Nu&apos;maniyyah)
          </p>
          <a 
            href="https://mufti.mu" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            Visit mufti.mu
            <ExternalLink className="h-4 w-4" />
          </a>
        </section> */}
      </main>
    </div>
  )
}
