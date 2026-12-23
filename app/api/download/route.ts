import { NextRequest } from "next/server";

// Our Contentful space. Asset URLs start with it: https://assets.ctfassets.net/<space>/...
// Without this check, anyone could download files from any Contentful account through this site.
const CONTENTFUL_SPACE_ID = "n7lbwg9xm90s";

function isOwnContentfulFile(url: URL): boolean {
   return (
      url.protocol === "https:" &&
      url.hostname.endsWith(".ctfassets.net") &&
      url.pathname.startsWith(`/${CONTENTFUL_SPACE_ID}/`)
   );
}

// Downloads are POST only. Crawlers follow links (GET), and each download streams a
// whole lecture through Vercel, so a GET is refused without contacting Contentful.
export function GET() {
   return new Response("Please use the download button on the lecture page.", {
      status: 405,
      headers: { Allow: "POST" },
   });
}

export async function POST(req: NextRequest) {
   let fileUrl: FormDataEntryValue | null;
   try {
      fileUrl = (await req.formData()).get("url");
   } catch {
      return new Response("Invalid form data", { status: 400 });
   }

   if (typeof fileUrl !== "string" || !fileUrl) {
      return new Response("Missing file URL", { status: 400 });
   }

   let urlObj: URL;
   try {
      urlObj = new URL(fileUrl);
   } catch {
      return new Response("Invalid file URL", { status: 400 });
   }

   if (!isOwnContentfulFile(urlObj)) {
      return new Response("Unauthorized", { status: 403 });
   }

   try {
      const response = await fetch(urlObj.href);

      if (!response.ok) {
         return new Response("Failed to fetch file", { status: 500 });
      }

      const contentType =
         response.headers.get("content-type") || "application/octet-stream";

      const fileName = urlObj.pathname.split("/").pop() || "download";

      return new Response(response.body, {
         headers: {
            "Content-Type": contentType,
            "Content-Disposition": `attachment; filename="${fileName}"`,
         },
      });

   } catch (error) {
      return new Response("Error downloading file", { status: 500 });
   }
}
