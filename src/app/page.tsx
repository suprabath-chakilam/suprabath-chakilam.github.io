import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { WorkLog } from "@/components/WorkLog";
import { CaseStudies } from "@/components/CaseStudies";
import { Capabilities } from "@/components/Capabilities";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 fade-in">
        <Hero />
        <About />
        <WorkLog />
        <CaseStudies />
        <Capabilities />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
