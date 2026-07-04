import { PresentationPage } from "@/components/presentation/PresentationPage";
import { buildPageMetadata } from "@/lib/fable/seo";

import "@/styles/presentation.css";

export const metadata = buildPageMetadata({
  title: "UPXL Presentation",
  description: "Internal UPXL product presentation.",
  path: "/presentation",
  noIndex: true,
});

export default function PresentationRoute() {
  return <PresentationPage />;
}
