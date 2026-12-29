import { libraryMarkdown } from "../../library/catalog/markdown";

export const dynamic = "force-static";

export function GET() {
  return new Response(libraryMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
