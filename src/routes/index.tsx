import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Achievements } from "@/components/portfolio/Achievements";
import { Services } from "@/components/portfolio/Services";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { AmbientBackground } from "@/components/portfolio/AmbientBackground";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Osama Yasin — Senior Flutter Developer" },
      {
        name: "description",
        content:
          "Osama Yasin is a Senior Flutter Developer from Amman, building production cross-platform mobile apps with Clean Architecture, Riverpod, and Firebase.",
      },
      { property: "og:title", content: "Osama Yasin — Senior Flutter Developer" },
      {
        property: "og:description",
        content:
          "Production Flutter apps for e-commerce, IoT, healthcare, and education. Available for senior roles and contracts.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <AmbientBackground />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
