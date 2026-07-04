import { FableLandingPage } from "@/components/fable/FableLandingPage";
import { HOME_METADATA } from "@/lib/fable/seo";

export const metadata = HOME_METADATA;

export default function Home() {
  return <FableLandingPage />;
}
