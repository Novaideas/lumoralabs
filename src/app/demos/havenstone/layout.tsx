import { DemoBanner } from "@/components/shared/DemoBanner";
import { HavenstoneHeader } from "@/components/havenstone/HavenstoneHeader";
import { HavenstoneFooter } from "@/components/havenstone/HavenstoneFooter";

export default function HavenstoneLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col font-corporate bg-haven-ivory text-haven-charcoal">
      <DemoBanner
        projectName="Havenstone Realty"
        caseStudyHref="/portfolio/havenstone-realty"
      />
      <HavenstoneHeader />
      <main className="flex-1">{children}</main>
      <HavenstoneFooter />
    </div>
  );
}
