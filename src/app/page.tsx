import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Philosophy from '@/components/Philosophy';
import SelectedWork from '@/components/SelectedWork';
import Workflow from '@/components/Workflow';
import TechEcosystem from '@/components/TechEcosystem';
import Resume from '@/components/Resume';
import Contact from '@/components/Contact';
import Finale from '@/components/Finale';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full flex flex-col">
        <Hero />
        <About />
        <Services />
        <Philosophy />
        <SelectedWork />
        <Workflow />
        <TechEcosystem />
        <Resume />
        <Contact />
        <Finale />
      </main>
    </>
  );
}
