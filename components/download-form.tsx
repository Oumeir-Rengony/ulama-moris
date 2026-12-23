import type { ReactNode } from "react"

interface DownloadFormProps {
  fileUrl?: string
  onDownload: () => void
  className?: string
  children: ReactNode
}

// A form, not a link: crawlers follow links, and every download streams a whole
// lecture through Vercel. The file arrives as an attachment, so the page stays open.
export function DownloadForm({ fileUrl, onDownload, className, children }: DownloadFormProps) {
  return (
    <form method="post" action="/api/download" onSubmit={onDownload}>
      <input type="hidden" name="url" value={fileUrl ?? ""} />
      <button type="submit" title="Download Audio" disabled={!fileUrl} className={className}>
        {children}
      </button>
    </form>
  )
}
