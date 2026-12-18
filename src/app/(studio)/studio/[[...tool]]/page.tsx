import { NextStudio } from "next-sanity/studio";
import config from "../../../../../sanity.config";

/** Sanity Studio: the client edits all site content here at /studio. */
export function generateStaticParams() {
  return [{ tool: [] }];
}

export default function StudioPage() {
  return <NextStudio config={config} />;
}
