import { DemoBanner } from "@/components/shared/DemoBanner";
import { PureSpaceHeader } from "@/components/purespace/PureSpaceHeader";
import { PureSpaceFooter } from "@/components/purespace/PureSpaceFooter";

export default function PureSpaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col font-corporate bg-white text-pure-navy">
      <DemoBanner
        projectName="PureSpace Facilities"
        caseStudyHref="/portfolio/purespace-facilities"
      />
      <PureSpaceHeader />
      <main className="flex-1">{children}</main>
      <PureSpaceFooter />
    </div>
  );
}
