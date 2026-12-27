import { AgencyHeader } from "@/components/agency/AgencyHeader";
import { AgencyFooter } from "@/components/agency/AgencyFooter";

export default function AgencyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-lumora-cream text-lumora-charcoal">
      <AgencyHeader />
      <main className="flex-1">{children}</main>
      <AgencyFooter />
    </div>
  );
}
