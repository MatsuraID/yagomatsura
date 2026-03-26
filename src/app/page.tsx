import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { About } from "@/components/about";
import { Writing } from "@/components/writing";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { CursorFollow } from "@/components/cursor-follow";

export default function Home() {
  return (
    <>
      <Nav />
      <CursorFollow />
      <main>
        <Hero />
        <Work />
        <About />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
