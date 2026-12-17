import HomeSections from "@/components/HomeSections";
import SiteShell from "@/components/SiteShell";
import { getHomeStructuredData } from "@/lib/structured-data";

export default function HomePage() {
  const structuredData = getHomeStructuredData();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteShell>
        <HomeSections />
      </SiteShell>
    </>
  );
}
