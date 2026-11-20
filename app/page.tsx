import { Achievements } from '@/components/achievements/Achievements';
import { BootSequence } from '@/components/chrome/BootSequence';
import { ClientChrome } from '@/components/chrome/ClientChrome';
import { Footer } from '@/components/chrome/Footer';
import { Navbar } from '@/components/chrome/Navbar';
import { Contact } from '@/components/contact/Contact';
import { DeployHistory } from '@/components/experience/DeployHistory';
import { GitHubPanel } from '@/components/github/GitHubPanel';
import { Hero } from '@/components/hero/Hero';
import { MetricsBar } from '@/components/metrics/MetricsBar';
import { RecruiterView } from '@/components/recruiter/RecruiterView';
import { Skills } from '@/components/skills/Skills';
import { Systems } from '@/components/systems/Systems';
import { ZenoHosp } from '@/components/zenohosp/ZenoHosp';
import { getGitHubData } from '@/lib/github';

// ISR: rebuild GitHub data every 6 hours.
export const revalidate = 21600;

export default async function Home() {
  const github = await getGitHubData();

  return (
    <>
      <Navbar />

      <div data-view="full">
        <BootSequence />
        <main id="main" tabIndex={-1}>
          <Hero />
          <MetricsBar />
          <DeployHistory />
          <ZenoHosp />
          <Systems />
          <Skills />
          <Achievements />
          <GitHubPanel data={github} />
          <Contact />
        </main>
        <Footer />
      </div>

      <div data-view="recruiter">
        <RecruiterView />
      </div>

      <ClientChrome />
    </>
  );
}
