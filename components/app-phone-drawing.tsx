import { Pause, SkipBack, SkipForward } from "lucide-react"

// A simplified drawing of the Android app's player screen. Purely decorative, so screen readers
// skip it. The caller sets the width (and any rotation) with `className`.
export function AppPhoneDrawing({ className }: { className: string }) {
  return (
    <div aria-hidden="true" className={className}>
      <div className="rounded-[2.5rem] bg-foreground p-2.5 shadow-2xl shadow-primary/20">
        <div className="flex aspect-[9/18] flex-col overflow-hidden rounded-[2rem] bg-background">
          <div className="mx-auto mt-3 h-1.5 w-16 rounded-full bg-foreground/15" />

          <div className="flex flex-1 flex-col px-5 pb-6 pt-6">
            <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-primary">
              <span className="px-2 text-center text-2xl font-bold text-primary-foreground">Ulama Moris</span>
            </div>

            <div className="mt-6 h-3 w-4/5 rounded-full bg-foreground/80" />
            <div className="mt-2 h-2.5 w-1/2 rounded-full bg-muted-foreground/40" />

            <div className="mt-auto">
              <div className="h-1 w-full rounded-full bg-muted">
                <div className="h-1 w-2/5 rounded-full bg-primary" />
              </div>
              <div className="mt-6 flex items-center justify-between px-2 text-foreground">
                <SkipBack className="size-5" />
                <div className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Pause className="size-6 fill-current" />
                </div>
                <SkipForward className="size-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
