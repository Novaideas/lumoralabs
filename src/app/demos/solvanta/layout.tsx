import { DemoBanner } from "@/components/shared/DemoBanner";
import { SolvantaHeader } from "@/components/solvanta/SolvantaHeader";
import { SolvantaFooter } from "@/components/solvanta/SolvantaFooter";

export default function SolvantaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col font-solvanta bg-white text-solvanta-navy">
      <DemoBanner
        projectName="Solvanta Energy"
        caseStudyHref="/portfolio/solvanta-energy"
      />
      <SolvantaHeader />
      <main className="flex-1">{children}</main>
      <SolvantaFooter />
    </div>
  );
}
