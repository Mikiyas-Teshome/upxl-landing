import { AEO_DIRECT_ANSWER } from "@/lib/fable/aeo";
import { SITE } from "@/lib/fable/content";

export const dynamic = "force-static";

export async function GET() {
  const body = `# AI / LLM information for ${SITE.name}

Site: ${SITE.url}
LLM index: ${SITE.url}/llms.txt
Full corpus: ${SITE.url}/llms-full.txt

${AEO_DIRECT_ANSWER}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
