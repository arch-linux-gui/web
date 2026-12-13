import { Suspense } from "react";
import { getJobs } from "@/lib/JobData";
import JobDetail from "./jobDetails";

export async function generateStaticParams() {
  return getJobs().map((page) => ({
    slug: page.slugs,
  }));
}

export default function Page({ params }: { params: { slug?: string[] } }) {
  // JobDetail reads ?jobId with useSearchParams(), which must sit inside a
  // Suspense boundary (Next 16 removed experimental.missingSuspenseWithCSRBailout).
  return (
    <Suspense>
      <JobDetail />
    </Suspense>
  );
}
