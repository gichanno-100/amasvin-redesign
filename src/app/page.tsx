import { BestMenu } from "@/components/best-menu";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Layer } from "@/components/layer";
import { News } from "@/components/news";
import { ScrollMotion } from "@/components/scroll-motion";
import { Story } from "@/components/story";
import { Visit } from "@/components/visit";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <div className="relative">
          <Hero />
          <div className="layer-hold" />
          <Layer id="menu" edge="var(--color-cream)" hold><BestMenu /></Layer>
          <Layer id="brand" edge="#fff" hold><Story /></Layer>
          <Layer id="benefit" edge="var(--color-ice)"><News /></Layer>
        </div>
        <Visit />
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
