import { ContactSection, SiteFooter } from "@/components/site/ContactSection";
import { Hero } from "@/components/site/Hero";
import { OutreachSection } from "@/components/site/OutreachSection";
import { PartnerSection, RecordSection } from "@/components/site/PartnerSection";
import { RobotSection } from "@/components/site/RobotSection";
import { SeasonArchive } from "@/components/site/SeasonArchive";
import { SiteNav } from "@/components/site/SiteNav";
import { SupportSection } from "@/components/site/SupportSection";
import { TeamSection } from "@/components/site/TeamSection";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <Hero />
        <TeamSection />
        <RobotSection />
        <SeasonArchive />
        <RecordSection />
        <OutreachSection />
        <PartnerSection />
        <SupportSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
